// Live Monitor: pick a class, choose a video source (Webcam, online Meeting tab, or CCTV/lecture
// Video file), calibrate angle, and monitor class attention completely on-device.
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Crosshair,
  ExternalLink,
  Eye,
  Film,
  FlipHorizontal2,
  Monitor,
  RotateCcw,
  ShieldCheck,
  Video,
  VideoOff,
} from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";
import { toast } from "sonner";

import { StatusBadge } from "@/components/common/StatusBadge";
import { AttentionGauge } from "@/components/monitor/AttentionGauge";
import { EngagementBreakdown } from "@/components/monitor/EngagementBreakdown";
import { LiveFeed } from "@/components/monitor/LiveFeed";
import { StudentTimeline } from "@/components/monitor/StudentTimeline";
import { TeachingAidPrompt } from "@/components/monitor/TeachingAidPrompt";
import { useAttentionMonitor, type VideoSource } from "@/components/monitor/use-attention-monitor";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { DEFAULT_CLASS_ID } from "@/data/batches";
import { useAuth } from "@/lib/auth-store";
import { useBatches } from "@/lib/batch-store";
import { pageHead } from "@/lib/page-head";
import { cameraUnlocked } from "@/lib/privacy";
import { setPrivacySetting, usePrivacyState } from "@/lib/privacy-store";
import {
  completeMonitoringSession,
  useMonitoringSessions,
  useSessionAlerts,
} from "@/lib/workflow-store";
import { loadStarterClassesForUser } from "@/lib/workspace-sync";

export const Route = createFileRoute("/_owner/live-monitor")({
  validateSearch: (search: Record<string, unknown>): { class?: string; session?: string } => {
    const classVal = search["class"];
    const sessionVal = search["session"];
    return {
      ...(typeof classVal === "string" ? { class: classVal } : {}),
      ...(typeof sessionVal === "string" ? { session: sessionVal } : {}),
    };
  },
  head: () =>
    pageHead(
      "Live Monitor",
      "Watch class attention live from a webcam, online meeting tab, or recorded video with anonymous on-device analysis.",
    ),
  component: LiveMonitorPage,
});

function LiveMonitorPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const user = useAuth();
  const batches = useBatches();
  const workflowSessions = useMonitoringSessions();
  const allAlerts = useSessionAlerts();
  const activeWorkflowSession = search.session
    ? workflowSessions.find((s) => s.id === search.session)
    : workflowSessions.find(
        (s) => s.status === "active" && (!search.class || s.classId === search.class),
      );

  const batch =
    batches.find((item) => item.id === (activeWorkflowSession?.classId ?? search.class)) ??
    batches.find((item) => item.id === DEFAULT_CLASS_ID) ??
    batches[0];

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [sourceMode, setSourceMode] = useState<VideoSource>(
    activeWorkflowSession?.videoSource ?? "webcam",
  );
  const [deviceId, setDeviceId] = useState("");
  const [mirror, setMirror] = useState(true);
  const [anonymized, setAnonymized] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const { settings, consent } = usePrivacyState();
  const blur = anonymized ? "all" : settings.blurFaces ? "faces" : "none";
  const unlocked = Boolean(
    batch && cameraUnlocked(consent.find((record) => record.batchId === batch.id)),
  );
  const linkedAlertCount = activeWorkflowSession
    ? allAlerts.filter((a) => a.sessionId === activeWorkflowSession.id).length
    : 0;

  const {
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
  } = useAttentionMonitor(
    batch?.id ?? "",
    blur,
    !settings.aggregateOnly,
    mirror,
    deviceId,
    activeWorkflowSession?.id,
  );

  const live = snapshot.phase === "live";
  const busy = live || snapshot.phase === "starting";
  const calibrated = calibration.yawOffset !== 0 || calibration.pitchOffset !== 0;
  const modelReady = live && !snapshot.previewOnly && snapshot.modelStatus === "ready";
  const openHref = typeof window !== "undefined" ? window.location.href : undefined;

  const statusTone =
    snapshot.phase === "error"
      ? "danger"
      : live
        ? snapshot.modelStatus === "error"
          ? "warning"
          : "success"
        : snapshot.phase === "starting"
          ? "warning"
          : "neutral";

  const statusText = live
    ? snapshot.previewOnly
      ? `Preview live • ${snapshot.fps} FPS`
      : snapshot.modelStatus === "loading"
        ? "Feed live • Loading model…"
        : snapshot.modelStatus === "error"
          ? "Feed live • Model unavailable"
          : `On-device • ${snapshot.fps} FPS`
    : snapshot.phase === "starting"
      ? "Connecting…"
      : snapshot.phase === "error"
        ? "Connection error"
        : "Ready";

  function handleStartPrimary(previewOnly: boolean) {
    if (sourceMode === "file") {
      fileInputRef.current?.click();
      return;
    }
    void start({ source: sourceMode, previewOnly });
  }

  function handleFileSelected(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    void start({ source: "file", file, previewOnly: !unlocked });
  }

  function handleCalibrate() {
    if (calibrateAngle()) {
      toast.success("Camera angle calibrated", {
        description: "Current facing direction is now treated as looking at the board.",
      });
    } else {
      toast.error("No face detected to calibrate", {
        description: "Face the board/camera clearly, then press Calibrate angle.",
      });
    }
  }

  async function handleLoadStarter() {
    if (!user?.uid || !user.emailVerified) return;
    setSeeding(true);
    try {
      await loadStarterClassesForUser(user.uid);
      toast.success("Starter classes loaded and saved to database");
    } catch {
      toast.error("Could not load starter classes.");
    } finally {
      setSeeding(false);
    }
  }

  const startLabel =
    sourceMode === "screen"
      ? "Share meeting tab"
      : sourceMode === "file"
        ? "Choose video file"
        : "Start live camera";

  const StartIcon = sourceMode === "screen" ? Monitor : sourceMode === "file" ? Film : Video;

  return (
    <>
      <h1 className="sr-only">Live Monitor</h1>

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        className="sr-only"
        onChange={handleFileSelected}
      />

      {activeWorkflowSession && (
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-l-4 border-l-success bg-card px-3 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-semibold text-foreground">{batch?.name ?? "Class"}</span>
            <span className="text-muted-foreground">{activeWorkflowSession.title}</span>
            <span className="text-muted-foreground">
              Started{" "}
              {new Date(activeWorkflowSession.startedAt).toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })}
            </span>
            <Link
              to="/alerts"
              search={{ session: activeWorkflowSession.id }}
              className="font-medium text-brand hover:underline"
            >
              {linkedAlertCount} {linkedAlertCount === 1 ? "alert" : "alerts"}
            </Link>
            <Link
              to="/attention-analytics"
              search={{ session: activeWorkflowSession.id }}
              className="font-medium text-brand hover:underline"
            >
              Analytics
            </Link>
          </div>
          {activeWorkflowSession.status === "active" && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-7 px-2.5 text-xs"
              onClick={() => {
                if (busy) {
                  stop();
                } else {
                  completeMonitoringSession(activeWorkflowSession.id);
                }
                toast.success("Session ended");
              }}
            >
              End Session
            </Button>
          )}
        </div>
      )}

      {/* Control bar */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border bg-card px-3 py-2">
        <Select
          value={batch?.id ?? ""}
          disabled={busy || batches.length === 0}
          onValueChange={(id) => navigate({ to: ".", search: { class: id }, replace: true })}
        >
          <SelectTrigger aria-label="Class" className="h-9 w-full @xl:w-56">
            <SelectValue placeholder={batches.length === 0 ? "No classes yet" : "Choose a class"}>
              {batch?.name}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            {batches.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={sourceMode}
          disabled={busy}
          onValueChange={(val) => setSourceMode(val as VideoSource)}
        >
          <SelectTrigger aria-label="Video source" className="h-9 w-full @xl:w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="webcam">Live webcam</SelectItem>
            <SelectItem value="screen">Online meeting tab</SelectItem>
            <SelectItem value="file">Video file (CCTV)</SelectItem>
          </SelectContent>
        </Select>

        {sourceMode === "webcam" && cameras.length > 0 && (
          <Select
            value={deviceId || "default"}
            disabled={busy}
            onValueChange={(val) => setDeviceId(val === "default" ? "" : val)}
          >
            <SelectTrigger aria-label="Camera device" className="h-9 w-full @xl:w-44">
              <SelectValue placeholder="Default camera" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default camera</SelectItem>
              {cameras.map((cam) => (
                <SelectItem key={cam.deviceId} value={cam.deviceId}>
                  {cam.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {busy ? (
          <Button variant="outline" size="sm" className="h-9" onClick={stop}>
            <VideoOff className="size-4" strokeWidth={1.75} aria-hidden="true" />
            {snapshot.previewOnly ? "Stop preview" : "Stop monitor"}
          </Button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              size="sm"
              className="h-9"
              disabled={sourceMode !== "file" && !unlocked}
              onClick={() => handleStartPrimary(false)}
            >
              <StartIcon className="size-4" strokeWidth={1.75} aria-hidden="true" />
              {sourceMode === "file" && !unlocked ? "Preview video file" : startLabel}
            </Button>
            {!unlocked && sourceMode !== "file" && (
              <Button
                variant="outline"
                size="sm"
                className="h-9"
                onClick={() => handleStartPrimary(true)}
              >
                <Eye className="size-4" strokeWidth={1.75} aria-hidden="true" />
                {sourceMode === "screen" ? "Preview tab" : "Preview camera"}
              </Button>
            )}
          </div>
        )}

        <StatusBadge tone={statusTone} className="py-1">
          <span data-testid="fps">{statusText}</span>
        </StatusBadge>

        <div className="flex flex-wrap items-center gap-2 @2xl:ml-auto">
          {sourceMode === "webcam" && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9"
              onClick={() => setMirror((prev) => !prev)}
              title="Mirror preview horizontally for front-facing cameras"
            >
              <FlipHorizontal2 className="size-4" strokeWidth={1.75} aria-hidden="true" />
              {mirror ? "Mirrored" : "Normal"}
            </Button>
          )}

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-9"
            disabled={!modelReady}
            onClick={handleCalibrate}
            title="Set current face direction as neutral board angle"
          >
            <Crosshair className="size-4" strokeWidth={1.75} aria-hidden="true" />
            Calibrate angle
          </Button>

          {calibrated && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-9 text-xs text-muted-foreground"
              onClick={resetCalibration}
              title="Reset camera angle offset to 0°/0°"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              {calibration.yawOffset}°/{calibration.pitchOffset}°
            </Button>
          )}
        </div>
      </div>

      {/* Privacy mode strip */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border bg-card px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <Switch id="anonymized-mode" checked={anonymized} onCheckedChange={setAnonymized} />
          <Label
            htmlFor="anonymized-mode"
            className="flex min-w-0 items-center gap-1.5 text-xs font-normal leading-snug"
          >
            <ShieldCheck
              className="size-4 shrink-0 text-success"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>
              <span className="font-medium">Anonymized Mode:</span> On-Device Only • Zero video
              uploaded
            </span>
          </Label>
        </div>
        <p className="text-xs text-muted-foreground">
          {calibrated
            ? `Angle baseline: Yaw ${calibration.yawOffset}° · Pitch ${calibration.pitchOffset}°`
            : "Visual cues approximate attention as a teaching aid — not cognitive truth or identity."}
        </p>
      </div>

      {batches.length === 0 && !busy && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-md border border-l-4 border-l-warning bg-card px-3 py-2.5 text-sm">
          <p>
            No classes are in your account yet. Use <span className="font-medium">Preview</span> or{" "}
            <span className="font-medium">Video file</span> above to test immediately, or add
            classes to save reports.
          </p>
          <div className="flex flex-wrap gap-2">
            {user?.emailVerified && (
              <Button
                variant="outline"
                size="sm"
                disabled={seeding}
                onClick={() => void handleLoadStarter()}
              >
                {seeding ? "Loading…" : "Load starter classes"}
              </Button>
            )}
            <Button asChild size="sm" variant="secondary">
              <Link to="/active-classes">Manage classes</Link>
            </Button>
          </div>
        </div>
      )}

      {batches.length > 0 && !unlocked && !busy && (
        <p className="mt-3 rounded-md border border-l-4 border-l-warning bg-card px-3 py-2 text-sm">
          Attention recording is locked for this class until parent consent is logged.{" "}
          <Link
            to="/privacy-consent"
            className="font-medium text-brand underline underline-offset-2"
          >
            Log consent
          </Link>{" "}
          — or use <span className="font-medium">Preview camera</span> /{" "}
          <span className="font-medium">Video file</span> above without saving any data.
        </p>
      )}

      {live && snapshot.previewOnly && (
        <p className="mt-3 rounded-md border border-l-4 border-l-info bg-card px-3 py-2 text-sm">
          Preview mode is active. No session reports are saved to the database in preview mode.
        </p>
      )}

      {snapshot.phase === "error" && snapshot.error && (
        <div
          role="alert"
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-l-4 border-l-destructive bg-card px-3 py-2 text-sm"
        >
          <span>{snapshot.error}</span>
          {snapshot.isPermissionError && openHref && (
            <Button asChild size="sm" variant="outline">
              <a href={openHref} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="size-3.5" aria-hidden="true" />
                Open in new tab
              </a>
            </Button>
          )}
        </div>
      )}

      {live && snapshot.modelStatus === "error" && snapshot.modelError && (
        <div
          role="alert"
          className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-l-4 border-l-warning bg-card px-3 py-2 text-sm"
        >
          <span>{snapshot.modelError}</span>
          <Button variant="outline" size="sm" onClick={retryModel}>
            Retry face model
          </Button>
        </div>
      )}

      {snapshot.promptVisible && (
        <div className="mt-3">
          <TeachingAidPrompt lowSeconds={snapshot.lowSeconds} onDismiss={dismissPrompt} />
        </div>
      )}

      {snapshot.savedSessionId && (
        <p className="mt-3 rounded-md border bg-card px-3 py-2 text-sm">
          Session ended. Its class-level report has been saved.{" "}
          <Link
            to="/session-reports"
            search={{ session: snapshot.savedSessionId }}
            className="font-medium text-brand underline underline-offset-2"
          >
            Open the report
          </Link>
        </p>
      )}

      <div className="mt-4 grid items-start gap-4 @2xl:grid-cols-5">
        <LiveFeed
          videoRef={videoRef}
          canvasRef={canvasRef}
          snapshot={snapshot}
          blurFaces={blur !== "none"}
          blurLocked={anonymized}
          onBlurChange={(on) => setPrivacySetting("blurFaces", on)}
          onRetryModel={retryModel}
          className="@2xl:col-span-3"
        />
        <div className="grid gap-4 @2xl:col-span-2">
          <AttentionGauge
            percent={snapshot.classPercent}
            studentsInView={snapshot.students.length}
            live={modelReady}
          />
          <EngagementBreakdown snapshot={snapshot} />
        </div>
      </div>

      <div className="mt-4">
        <StudentTimeline snapshot={snapshot} aggregateOnly={settings.aggregateOnly} />
      </div>
    </>
  );
}
