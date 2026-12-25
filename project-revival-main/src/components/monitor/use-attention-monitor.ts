// On-device MediaPipe attention monitor running directly in browser memory.
// Supports Live Webcam, Online Meeting Screen/Tab Share, and local CCTV/Lecture Video files.
// No video frames ever leave the browser; only class-level percentages are saved on stop.
import { useCallback, useEffect, useRef, useState } from "react";

import type { SessionAnalytics, SessionReport } from "@/data/types";
import { localIsoDate } from "@/hooks/use-today";
import {
  ATTENTION_RULES,
  anonymousLabel,
  classAttentionPercent,
  gazeOnBoard,
  headFocused,
  isSustainedLowAttention,
  lowAttentionRunSeconds,
  type AttentionStatus,
} from "@/lib/attention";
import {
  loadFaceDetector,
  measureLighting,
  type FaceDetector,
  type LightingQuality,
} from "@/lib/face-detector";
import {
  createTracker,
  isStudentPersistentlyLow,
  sessionAttentionPercent,
  updateTracks,
  type TrackerState,
} from "@/lib/face-tracker";
import { bucketSamples } from "@/lib/session-report";
import { addLiveSession } from "@/lib/session-store";
import {
  addSessionAlert,
  completeMonitoringSession,
  saveSessionAnalytics,
  startMonitoringSession,
} from "@/lib/workflow-store";
import { drawFeed, readFeedColours, type BlurMode, type FeedColours } from "./draw-feed";

export type VideoSource = "webcam" | "screen" | "file";

export type CameraDeviceOption = {
  deviceId: string;
  label: string;
};

export type AngleCalibration = {
  yawOffset: number;
  pitchOffset: number;
};

export type ModelStatus = "idle" | "loading" | "ready" | "error";

export type StudentView = {
  id: number;
  label: string;
  status: AttentionStatus;
  sessionPercent: number;
  yaw: number;
  pitch: number;
  gazeOffset: number;
  eyeClosure: number;
  lowSeconds: number;
  persistentLow: boolean;
};

export type MonitorSnapshot = {
  phase: "off" | "starting" | "live" | "error";
  source: VideoSource;
  error: string | null;
  isPermissionError: boolean;
  modelStatus: ModelStatus;
  modelError: string | null;
  previewOnly: boolean;
  lighting: LightingQuality;
  connected: boolean;
  fps: number;
  elapsedSeconds: number;
  students: StudentView[];
  persistentLowCount: number;
  classPercent: number | null;
  gazeOnBoard: number;
  gazeAway: number;
  headFocused: number;
  headTurned: number;
  drowsy: number;
  lowSeconds: number;
  promptVisible: boolean;
  savedSessionId: string | null;
  calibration: AngleCalibration;
};

const ZERO_CAL: AngleCalibration = { yawOffset: 0, pitchOffset: 0 };

const OFF: MonitorSnapshot = {
  phase: "off",
  source: "webcam",
  error: null,
  isPermissionError: false,
  modelStatus: "idle",
  modelError: null,
  previewOnly: false,
  lighting: "unknown",
  connected: false,
  fps: 0,
  elapsedSeconds: 0,
  students: [],
  persistentLowCount: 0,
  classPercent: null,
  gazeOnBoard: 0,
  gazeAway: 0,
  headFocused: 0,
  headTurned: 0,
  drowsy: 0,
  lowSeconds: 0,
  promptVisible: false,
  savedSessionId: null,
  calibration: ZERO_CAL,
};

type Run = {
  cancelled: boolean;
  rafId: number;
  source: VideoSource;
  stream: MediaStream | null;
  objectUrl: string | null;
  detector: FaceDetector | null;
  modelStatus: ModelStatus;
  modelError: string | null;
  previewOnly: boolean;
  lighting: LightingQuality;
  tracker: TrackerState;
  colours: FeedColours;
  started: Date;
  startedMs: number;
  lastSecondMs: number;
  lastDetectMs: number;
  lastLightMs: number;
  lastUiPushMs: number;
  frameTimestamps: number[];
  rawYawAvg: number;
  rawPitchAvg: number;
  hasFaceSample: boolean;
  samples: (number | null)[];
  batchId: string;
  workflowSessionId: string | null;
  dismissedAtLow: boolean;
  // Real cumulative telemetry collected during live on-device monitoring.
  headFocusedCount: number;
  headTurnedCount: number;
  gazeOnCount: number;
  gazeAwayCount: number;
  eyeClosedObsCount: number;
  totalObsCount: number;
  drowsyEventsCount: number;
  lastDrowsyAlertMs: number;
  lowAlertLogged: boolean;
  lightingAlertLogged: boolean;
  fpsSum: number;
  fpsSamples: number;
};

function friendlySourceError(
  error: unknown,
  source: VideoSource,
): { message: string; perm: boolean } {
  if (error instanceof DOMException) {
    if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError") {
      return {
        message:
          source === "screen"
            ? "Screen/tab sharing was cancelled or denied. Choose a meeting tab or window to share."
            : "Camera permission was denied. Allow camera access in your browser site settings, or open this app in a new browser tab. You can also switch to Video file or Meeting tab above.",
        perm: true,
      };
    }
    if (error.name === "NotFoundError" || error.name === "DevicesNotFoundError") {
      return {
        message:
          "No camera device was found on this computer. Connect a webcam, or switch to Video file / Meeting tab above.",
        perm: false,
      };
    }
    if (error.name === "NotReadableError" || error.name === "TrackStartError") {
      return {
        message:
          "Your camera is already being used by another app or tab (Zoom, Meet, or another window). Close it and try again, or use Meeting tab / Video file.",
        perm: false,
      };
    }
    if (error.name === "SecurityError") {
      return {
        message:
          "Camera access is blocked in this embedded window. Open the app in a new browser tab over HTTPS, or use Video file mode.",
        perm: true,
      };
    }
    if (error.name === "OverconstrainedError" || error.name === "ConstraintNotSatisfiedError") {
      return {
        message:
          "The selected camera could not match the requested video format. Try switching to Default camera.",
        perm: false,
      };
    }
  }
  return {
    message:
      error instanceof Error
        ? `Could not start ${source}: ${error.message}`
        : `Could not connect to the ${source}. Check permissions or try Video file mode.`,
    perm: false,
  };
}

async function openCameraStream(deviceId: string): Promise<MediaStream> {
  const attempts: MediaStreamConstraints[] = [];
  if (deviceId) {
    attempts.push({
      video: { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } },
      audio: false,
    });
    attempts.push({ video: { deviceId: { exact: deviceId } }, audio: false });
  }
  attempts.push({
    video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
    audio: false,
  });
  attempts.push({ video: { facingMode: "user" }, audio: false });
  attempts.push({ video: true, audio: false });

  let lastError: unknown;
  for (const constraints of attempts) {
    try {
      return await navigator.mediaDevices.getUserMedia(constraints);
    } catch (error) {
      lastError = error;
      if (
        error instanceof DOMException &&
        (error.name === "NotAllowedError" ||
          error.name === "PermissionDeniedError" ||
          error.name === "NotFoundError" ||
          error.name === "DevicesNotFoundError" ||
          error.name === "NotReadableError" ||
          error.name === "TrackStartError" ||
          error.name === "SecurityError")
      ) {
        throw error;
      }
    }
  }
  throw lastError;
}

function waitForVideoMetadata(video: HTMLVideoElement, timeoutMs = 4000): Promise<void> {
  if (video.readyState >= 1) return Promise.resolve();
  return new Promise((resolve) => {
    const timer = window.setTimeout(done, timeoutMs);
    function done() {
      window.clearTimeout(timer);
      video.removeEventListener("loadedmetadata", done);
      video.removeEventListener("canplay", done);
      resolve();
    }
    video.addEventListener("loadedmetadata", done, { once: true });
    video.addEventListener("canplay", done, { once: true });
  });
}

export type StartOptions = {
  source?: VideoSource;
  file?: File;
  previewOnly?: boolean;
};

export function useAttentionMonitor(
  batchId: string,
  blur: BlurMode,
  showIds: boolean,
  mirror: boolean,
  deviceId: string,
  workflowSessionId?: string,
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runRef = useRef<Run | null>(null);
  const blurRef = useRef<BlurMode>(blur);
  const showIdsRef = useRef<boolean>(showIds);
  const mirrorRef = useRef<boolean>(mirror);
  const calRef = useRef<AngleCalibration>(ZERO_CAL);

  const [snapshot, setSnapshot] = useState<MonitorSnapshot>(OFF);
  const [cameras, setCameras] = useState<CameraDeviceOption[]>([]);
  const [calibration, setCalibration] = useState<AngleCalibration>(ZERO_CAL);

  blurRef.current = blur;
  showIdsRef.current = showIds;
  mirrorRef.current = mirror;

  const refreshCameras = useCallback(async () => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videoDevices = devices
        .filter((d) => d.kind === "videoinput")
        .map((d, index) => ({
          deviceId: d.deviceId,
          label: d.label || `Camera ${index + 1}`,
        }));
      setCameras(videoDevices);
    } catch {
      // Ignore device enumeration errors prior to permission.
    }
  }, []);

  useEffect(() => {
    void refreshCameras();
  }, [refreshCameras]);

  const finishRun = useCallback(
    (run: Run, saveReport: boolean): string | null => {
      run.cancelled = true;
      if (run.rafId) window.cancelAnimationFrame(run.rafId);
      run.detector?.close();
      run.detector = null;
      run.stream?.getTracks().forEach((track) => {
        track.onended = null;
        track.stop();
      });
      run.stream = null;
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current.srcObject = null;
        videoRef.current.removeAttribute("src");
        videoRef.current.onended = null;
        videoRef.current.load();
      }
      if (run.objectUrl) {
        URL.revokeObjectURL(run.objectUrl);
        run.objectUrl = null;
      }
      if (runRef.current === run) runRef.current = null;

      if (!saveReport || run.previewOnly || !run.batchId) return null;
      const validReadings = run.samples.filter((value) => value !== null);
      if (validReadings.length === 0) return null;

      // Use 1-second buckets for short sessions (< 60s) so charts remain informative.
      const intervalSeconds = run.samples.length < 60 ? 1 : 5;
      const report: SessionReport = {
        id: `live-${run.started.getTime()}`,
        batchId: run.batchId,
        date: localIsoDate(run.started),
        startMinute: run.started.getHours() * 60 + run.started.getMinutes(),
        intervalSeconds,
        attention: bucketSamples(run.samples, intervalSeconds),
        source: "live",
      };
      addLiveSession(report);

      const headTotal = run.headFocusedCount + run.headTurnedCount;
      const gazeTotal = run.gazeOnCount + run.gazeAwayCount;
      const targetSessionId = run.workflowSessionId ?? report.id;
      const analytics: SessionAnalytics = {
        sessionId: targetSessionId,
        headPoseFocusedPercent: headTotal > 0 ? (run.headFocusedCount / headTotal) * 100 : 0,
        headPoseTurnedPercent: headTotal > 0 ? (run.headTurnedCount / headTotal) * 100 : 0,
        gazeOnBoardPercent: gazeTotal > 0 ? (run.gazeOnCount / gazeTotal) * 100 : null,
        gazeAwayPercent: gazeTotal > 0 ? (run.gazeAwayCount / gazeTotal) * 100 : null,
        eyeClosureRatePercent:
          run.totalObsCount > 0
            ? Math.round((run.eyeClosedObsCount / run.totalObsCount) * 1000) / 10
            : 0,
        drowsyEventsCount: run.drowsyEventsCount,
        avgFps: run.fpsSamples > 0 ? Math.round(run.fpsSum / run.fpsSamples) : 0,
        avgConfidencePercent: null, // Not reported by browser Face Landmarker
        uncertainDetectionsCount: report.attention.filter((v) => v === null).length,
        totalReadings: report.attention.length,
        validReadings: validReadings.length,
        dataOrigin: "live",
      };

      if (run.workflowSessionId) {
        completeMonitoringSession(run.workflowSessionId, { reportId: report.id, analytics });
      } else {
        const auto = startMonitoringSession({
          classId: run.batchId,
          title: "Live Classroom Session",
          videoSource: run.source,
          cameraId: deviceId || "default",
          cameraLabel:
            run.source === "screen"
              ? "Online meeting tab"
              : run.source === "file"
                ? "Video file"
                : "Live webcam",
          consentConfirmed: true,
          privacyAcknowledged: true,
        });
        if (auto.session) {
          completeMonitoringSession(auto.session.id, {
            reportId: report.id,
            analytics: { ...analytics, sessionId: auto.session.id },
          });
        } else {
          saveSessionAnalytics(analytics);
        }
      }
      return report.id;
    },
    [deviceId],
  );

  const loadDetectorForRun = useCallback(async (run: Run) => {
    run.modelStatus = "loading";
    run.modelError = null;
    setSnapshot((prev) => ({
      ...prev,
      modelStatus: "loading",
      modelError: null,
    }));

    try {
      const detector = await loadFaceDetector();
      if (run.cancelled) {
        detector.close();
        return;
      }
      run.detector = detector;
      run.modelStatus = "ready";
      run.modelError = null;
      setSnapshot((prev) => ({
        ...prev,
        modelStatus: "ready",
        modelError: null,
      }));
    } catch (error) {
      if (run.cancelled) return;
      const message =
        error instanceof Error ? error.message : "Face detection model could not be loaded.";
      run.modelStatus = "error";
      run.modelError = `Video feed is connected, but the on-device face model could not load (${message}).`;
      setSnapshot((prev) => ({
        ...prev,
        modelStatus: "error",
        modelError: run.modelError,
      }));
    }
  }, []);

  const retryModel = useCallback(() => {
    const run = runRef.current;
    if (!run || run.cancelled || run.modelStatus === "loading" || run.detector) return;
    void loadDetectorForRun(run);
  }, [loadDetectorForRun]);

  const calibrateAngle = useCallback(() => {
    const run = runRef.current;
    if (!run || !run.hasFaceSample) return false;
    const next: AngleCalibration = {
      yawOffset: Math.round(run.rawYawAvg * 10) / 10,
      pitchOffset: Math.round(run.rawPitchAvg * 10) / 10,
    };
    calRef.current = next;
    setCalibration(next);
    return true;
  }, []);

  const resetCalibration = useCallback(() => {
    calRef.current = ZERO_CAL;
    setCalibration(ZERO_CAL);
  }, []);

  const stop = useCallback(() => {
    const run = runRef.current;
    if (!run) return;
    const savedSessionId = finishRun(run, true);
    setSnapshot({ ...OFF, source: run.source, savedSessionId, calibration: calRef.current });
  }, [finishRun]);

  const start = useCallback(
    async (options?: StartOptions) => {
      if (runRef.current) return;
      const source: VideoSource = options?.source ?? "webcam";
      const previewOnly = Boolean(options?.previewOnly);

      if (
        source === "webcam" &&
        (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia)
      ) {
        setSnapshot({
          ...OFF,
          source,
          phase: "error",
          isPermissionError: true,
          previewOnly,
          calibration: calRef.current,
          error:
            "This browser window does not expose live camera access. Open this app in a new HTTPS tab, or switch to Video file / Meeting tab mode.",
        });
        return;
      }

      if (
        source === "screen" &&
        (typeof navigator === "undefined" || !navigator.mediaDevices?.getDisplayMedia)
      ) {
        setSnapshot({
          ...OFF,
          source,
          phase: "error",
          isPermissionError: false,
          previewOnly,
          calibration: calRef.current,
          error:
            "Screen/tab sharing is not supported in this browser. Try desktop Chrome/Edge or upload a recorded Video file instead.",
        });
        return;
      }

      if (source === "file" && !options?.file) {
        setSnapshot({
          ...OFF,
          source,
          phase: "error",
          previewOnly,
          calibration: calRef.current,
          error: "Select a video file (.mp4, .webm, or .mov) first.",
        });
        return;
      }

      const nowMs = performance.now();
      const run: Run = {
        cancelled: false,
        rafId: 0,
        source,
        stream: null,
        objectUrl: null,
        detector: null,
        modelStatus: "idle",
        modelError: null,
        previewOnly,
        lighting: "unknown",
        tracker: createTracker(),
        colours: readFeedColours(),
        started: new Date(),
        startedMs: nowMs,
        lastSecondMs: nowMs,
        lastDetectMs: 0,
        lastLightMs: 0,
        lastUiPushMs: 0,
        frameTimestamps: [],
        rawYawAvg: 0,
        rawPitchAvg: 0,
        hasFaceSample: false,
        samples: [],
        batchId,
        workflowSessionId: workflowSessionId ?? null,
        dismissedAtLow: false,
        headFocusedCount: 0,
        headTurnedCount: 0,
        gazeOnCount: 0,
        gazeAwayCount: 0,
        eyeClosedObsCount: 0,
        totalObsCount: 0,
        drowsyEventsCount: 0,
        lastDrowsyAlertMs: 0,
        lowAlertLogged: false,
        lightingAlertLogged: false,
        fpsSum: 0,
        fpsSamples: 0,
      };
      runRef.current = run;
      setSnapshot({
        ...OFF,
        source,
        phase: "starting",
        previewOnly,
        calibration: calRef.current,
      });

      const video = videoRef.current;
      if (!video) {
        finishRun(run, false);
        setSnapshot({
          ...OFF,
          source,
          phase: "error",
          previewOnly,
          error: "Video element unavailable. Refresh the page and try again.",
        });
        return;
      }

      // Step 1: Attach video source immediately so video displays before MediaPipe finishes loading.
      try {
        if (source === "file" && options?.file) {
          const url = URL.createObjectURL(options.file);
          run.objectUrl = url;
          video.srcObject = null;
          video.src = url;
          video.loop = false;
          video.muted = true;
          video.playsInline = true;
          video.onended = () => {
            if (runRef.current === run) {
              const savedId = finishRun(run, true);
              setSnapshot({ ...OFF, source, savedSessionId: savedId, calibration: calRef.current });
            }
          };
          await waitForVideoMetadata(video);
          await video.play();
        } else {
          const stream =
            source === "screen"
              ? await navigator.mediaDevices.getDisplayMedia({
                  video: { frameRate: { ideal: 15, max: 30 } },
                  audio: false,
                })
              : await openCameraStream(deviceId);

          if (run.cancelled) {
            stream.getTracks().forEach((t) => t.stop());
            return;
          }
          run.stream = stream;
          const videoTrack = stream.getVideoTracks()[0];
          if (videoTrack) {
            videoTrack.onended = () => {
              if (runRef.current === run) {
                const savedId = finishRun(run, true);
                setSnapshot({
                  ...OFF,
                  source,
                  savedSessionId: savedId,
                  calibration: calRef.current,
                });
              }
            };
          }
          if (source === "webcam") {
            void refreshCameras();
          }

          video.removeAttribute("src");
          video.srcObject = stream;
          video.muted = true;
          video.playsInline = true;
          await waitForVideoMetadata(video);
          try {
            await video.play();
          } catch (playErr) {
            // If stream is active, let the browser finish autoplaying rather than killing the camera.
            if (!stream.active) throw playErr;
          }
        }
      } catch (error) {
        const wasCancelled = run.cancelled;
        finishRun(run, false);
        if (!wasCancelled) {
          const { message, perm } = friendlySourceError(error, source);
          setSnapshot({
            ...OFF,
            source,
            phase: "error",
            isPermissionError: perm,
            previewOnly,
            calibration: calRef.current,
            error: message,
          });
        }
        return;
      }

      setSnapshot({
        ...OFF,
        source,
        phase: "live",
        connected: true,
        previewOnly,
        modelStatus: previewOnly ? "idle" : "loading",
        calibration: calRef.current,
      });

      // Step 2: Load the on-device MediaPipe face model independently.
      if (!previewOnly) {
        void loadDetectorForRun(run);
      }

      const tick = (frameTime: number) => {
        if (run.cancelled) return;
        run.rafId = window.requestAnimationFrame(tick);

        const activeVideo = videoRef.current;
        const canvas = canvasRef.current;
        if (!activeVideo || !canvas || activeVideo.readyState < 2) return;

        // Cap processing at ~12–15 FPS to keep CPU responsive on standard classroom hardware.
        if (frameTime - run.lastDetectMs < 70) return;
        run.lastDetectMs = frameTime;

        const cal = calRef.current;
        const shouldMirror = run.source === "webcam" && mirrorRef.current;

        // Periodically check lighting quality (~once per second).
        if (frameTime - run.lastLightMs >= 1000) {
          run.lastLightMs = frameTime;
          run.lighting = measureLighting(activeVideo);
        }

        if (run.detector && !run.previewOnly) {
          const rawFaces = run.detector.detect(activeVideo, frameTime);
          if (rawFaces.length > 0) {
            run.rawYawAvg =
              rawFaces.reduce((sum, f) => sum + f.signals.yawDegrees, 0) / rawFaces.length;
            run.rawPitchAvg =
              rawFaces.reduce((sum, f) => sum + f.signals.pitchDegrees, 0) / rawFaces.length;
            run.hasFaceSample = true;
          } else {
            run.hasFaceSample = false;
          }

          // Apply camera-mount angle calibration so angles are relative to the board.
          const calibratedFaces = rawFaces.map((face) => ({
            ...face,
            signals: {
              ...face.signals,
              yawDegrees: face.signals.yawDegrees - cal.yawOffset,
              pitchDegrees: face.signals.pitchDegrees - cal.pitchOffset,
            },
          }));
          updateTracks(run.tracker, calibratedFaces, frameTime);
        }

        drawFeed(
          canvas,
          activeVideo,
          run.detector && !run.previewOnly ? run.tracker.tracks : [],
          blurRef.current,
          run.colours,
          showIdsRef.current,
          shouldMirror,
        );

        // Rolling FPS over the last second.
        run.frameTimestamps.push(frameTime);
        while (run.frameTimestamps.length > 0 && frameTime - (run.frameTimestamps[0] ?? 0) > 1000) {
          run.frameTimestamps.shift();
        }
        const fps = run.frameTimestamps.length;

        const tracks = run.detector && !run.previewOnly ? run.tracker.tracks : [];
        const statuses = tracks.map((t) => t.status);
        const classPercent =
          run.detector && !run.previewOnly ? classAttentionPercent(statuses) : null;

        if (run.detector && !run.previewOnly && frameTime - run.lastSecondMs >= 1000) {
          run.lastSecondMs = frameTime;
          run.samples.push(classPercent);
          run.fpsSum += fps;
          run.fpsSamples += 1;

          // Accumulate real observed visual cues once per second.
          for (const t of tracks) {
            run.totalObsCount += 1;
            if (headFocused(t.signals)) run.headFocusedCount += 1;
            else run.headTurnedCount += 1;
            if (gazeOnBoard(t.signals)) run.gazeOnCount += 1;
            else run.gazeAwayCount += 1;
            if (t.signals.eyeClosure > ATTENTION_RULES.eyeClosedAbove) run.eyeClosedObsCount += 1;
          }

          const drowsyNow = tracks.filter((t) => t.status === "drowsy").length;
          if (drowsyNow > 0 && frameTime - run.lastDrowsyAlertMs >= 15000) {
            run.drowsyEventsCount += drowsyNow;
            run.lastDrowsyAlertMs = frameTime;
            if (run.workflowSessionId) {
              addSessionAlert({
                sessionId: run.workflowSessionId,
                classId: run.batchId,
                type: "eye-closure",
                description: `Drowsiness / eye-closure cue detected for ${drowsyNow} position(s).`,
                timestamp: new Date().toISOString(),
                elapsedSeconds: Math.floor((frameTime - run.startedMs) / 1000),
                threshold: `Eyes closed > ${ATTENTION_RULES.drowsyAfterSeconds}s`,
                durationSeconds: Math.ceil(ATTENTION_RULES.drowsyAfterSeconds),
                reviewStatus: "pending",
                dataOrigin: "live",
              });
            }
          }

          if (
            (run.lighting === "dim" || run.lighting === "backlit") &&
            !run.lightingAlertLogged &&
            run.workflowSessionId
          ) {
            run.lightingAlertLogged = true;
            addSessionAlert({
              sessionId: run.workflowSessionId,
              classId: run.batchId,
              type: "lighting",
              description:
                run.lighting === "dim"
                  ? "Low room lighting detected; detection reliability may be reduced."
                  : "Strong backlighting detected; adjust camera angle or curtains.",
              timestamp: new Date().toISOString(),
              elapsedSeconds: Math.floor((frameTime - run.startedMs) / 1000),
              threshold: "Lighting quality probe",
              durationSeconds: 0,
              reviewStatus: "pending",
              dataOrigin: "live",
            });
          }
        }

        const lowSeconds = lowAttentionRunSeconds(run.samples);
        if (lowSeconds === 0) {
          run.dismissedAtLow = false;
          run.lowAlertLogged = false;
        }
        const promptVisible =
          !run.previewOnly && isSustainedLowAttention(run.samples) && !run.dismissedAtLow;

        if (
          !run.previewOnly &&
          isSustainedLowAttention(run.samples) &&
          !run.lowAlertLogged &&
          run.workflowSessionId
        ) {
          run.lowAlertLogged = true;
          addSessionAlert({
            sessionId: run.workflowSessionId,
            classId: run.batchId,
            type: "sustained-low-engagement",
            description: `Class visual engagement estimate stayed below ${ATTENTION_RULES.lowAttentionBelowPercent}% for ${lowSeconds}s.`,
            timestamp: new Date().toISOString(),
            elapsedSeconds: Math.floor((frameTime - run.startedMs) / 1000),
            threshold: `< ${ATTENTION_RULES.lowAttentionBelowPercent}% for ${ATTENTION_RULES.lowAttentionAfterSeconds}s`,
            durationSeconds: lowSeconds,
            reviewStatus: "pending",
            dataOrigin: "live",
          });
        }

        if (frameTime - run.lastUiPushMs < 140) return;
        run.lastUiPushMs = frameTime;

        const students: StudentView[] = tracks.map((track) => ({
          id: track.id,
          label: anonymousLabel(track.id),
          status: track.status,
          sessionPercent: sessionAttentionPercent(track),
          yaw: Math.round(shouldMirror ? -track.signals.yawDegrees : track.signals.yawDegrees),
          pitch: Math.round(track.signals.pitchDegrees),
          gazeOffset: Math.round(track.signals.gazeOffset * 100) / 100,
          eyeClosure: Math.round(track.signals.eyeClosure * 100) / 100,
          lowSeconds: Math.floor(track.persistentLowSeconds),
          persistentLow: isStudentPersistentlyLow(track),
        }));

        setSnapshot({
          phase: "live",
          source: run.source,
          error: null,
          isPermissionError: false,
          modelStatus: run.modelStatus,
          modelError: run.modelError,
          previewOnly: run.previewOnly,
          lighting: run.lighting,
          connected: true,
          fps,
          elapsedSeconds: Math.floor((frameTime - run.startedMs) / 1000),
          students,
          persistentLowCount: students.filter((s) => s.persistentLow).length,
          classPercent,
          gazeOnBoard: tracks.filter((t) => gazeOnBoard(t.signals)).length,
          gazeAway: tracks.filter((t) => !gazeOnBoard(t.signals)).length,
          headFocused: tracks.filter((t) => headFocused(t.signals)).length,
          headTurned: tracks.filter((t) => !headFocused(t.signals)).length,
          drowsy: tracks.filter((t) => t.status === "drowsy").length,
          lowSeconds,
          promptVisible,
          savedSessionId: null,
          calibration: cal,
        });
      };

      run.rafId = window.requestAnimationFrame(tick);
    },
    [batchId, deviceId, finishRun, loadDetectorForRun, refreshCameras, workflowSessionId],
  );

  const dismissPrompt = useCallback(() => {
    if (runRef.current) runRef.current.dismissedAtLow = true;
    setSnapshot((prev) => ({ ...prev, promptVisible: false }));
  }, []);

  useEffect(() => {
    return () => {
      if (runRef.current) finishRun(runRef.current, false);
    };
  }, [finishRun]);

  return {
    snapshot,
    videoRef,
    canvasRef,
    cameras,
    calibration,
    start,
    stop,
    retryModel,
    calibrateAngle,
    resetCalibration,
    dismissPrompt,
  };
}
