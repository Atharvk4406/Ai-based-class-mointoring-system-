// Loads MediaPipe Face Landmarker in the browser and extracts head pose angles (yaw/pitch),
// eye gaze offset (including looking down), and eye closure completely on-device.
import type { FaceObservation } from "./face-tracker";

// Must match the @mediapipe/tasks-vision version installed in package.json.
const WASM_URLS = [
  "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm",
  "https://unpkg.com/@mediapipe/tasks-vision@1.5.0/wasm",
];
// Local bundled model first (copied from attention-engine/), CDN fallback if unavailable.
const MODEL_URLS = [
  "/models/face_landmarker.task",
  "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
];

// The most faces looked for in one frame.
const MAX_FACES = 20;

export type LightingQuality = "good" | "dim" | "backlit" | "unknown";

export type FaceDetector = {
  detect: (video: HTMLVideoElement, timeMs: number) => FaceObservation[];
  close: () => void;
};

let probeCanvas: HTMLCanvasElement | null = null;

/** Samples frame brightness to detect dim rooms or strong backlighting. */
export function measureLighting(video: HTMLVideoElement): LightingQuality {
  if (video.videoWidth === 0 || video.videoHeight === 0 || video.readyState < 2) {
    return "unknown";
  }
  try {
    probeCanvas ??= document.createElement("canvas");
    const w = 32;
    const h = 18;
    probeCanvas.width = w;
    probeCanvas.height = h;
    const ctx = probeCanvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return "unknown";
    ctx.drawImage(video, 0, 0, w, h);
    const { data } = ctx.getImageData(0, 0, w, h);
    let sum = 0;
    let brightPixels = 0;
    let darkPixels = 0;
    const count = w * h;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i] ?? 0;
      const g = data[i + 1] ?? 0;
      const b = data[i + 2] ?? 0;
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      sum += luma;
      if (luma > 235) brightPixels++;
      if (luma < 45) darkPixels++;
    }
    const mean = sum / count;
    if (mean < 52) return "dim";
    if (brightPixels / count > 0.28 && darkPixels / count > 0.16) return "backlit";
    return "good";
  } catch {
    return "unknown";
  }
}

export async function loadFaceDetector(): Promise<FaceDetector> {
  // Imported dynamically because MediaPipe only runs in the browser.
  const { FaceLandmarker, FilesetResolver } = await import("@mediapipe/tasks-vision");

  let files: Awaited<ReturnType<typeof FilesetResolver.forVisionTasks>> | null = null;
  let lastError: unknown;
  for (const wasmUrl of WASM_URLS) {
    try {
      files = await FilesetResolver.forVisionTasks(wasmUrl);
      break;
    } catch (error) {
      lastError = error;
    }
  }
  if (!files) throw lastError ?? new Error("Could not load MediaPipe WASM runtime.");

  let landmarker: Awaited<ReturnType<typeof FaceLandmarker.createFromOptions>> | null = null;
  for (const modelUrl of MODEL_URLS) {
    try {
      landmarker = await FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: modelUrl, delegate: "CPU" },
        runningMode: "VIDEO",
        numFaces: MAX_FACES,
        minFaceDetectionConfidence: 0.3,
        minFacePresenceConfidence: 0.3,
        minTrackingConfidence: 0.3,
        outputFaceBlendshapes: true,
        outputFacialTransformationMatrixes: true,
      });
      break;
    } catch (error) {
      lastError = error;
    }
  }
  if (!landmarker) throw lastError ?? new Error("Could not initialize Face Landmarker model.");

  let lastTimestamp = 0;

  return {
    detect(video, timeMs) {
      if (video.videoWidth === 0 || video.videoHeight === 0 || video.readyState < 2) return [];
      // MediaPipe requires strictly increasing timestamps across frames.
      const ts = Math.max(lastTimestamp + 1, Math.floor(timeMs));
      lastTimestamp = ts;

      let result: ReturnType<typeof landmarker.detectForVideo>;
      try {
        result = landmarker.detectForVideo(video, ts);
      } catch {
        return [];
      }

      const faces: FaceObservation[] = [];

      result.faceLandmarks.forEach((landmarks, index) => {
        let minX = 1;
        let minY = 1;
        let maxX = 0;
        let maxY = 0;
        for (const point of landmarks) {
          minX = Math.min(minX, point.x);
          minY = Math.min(minY, point.y);
          maxX = Math.max(maxX, point.x);
          maxY = Math.max(maxY, point.y);
        }
        if (maxX <= minX || maxY <= minY) return;

        // Eye blendshape scores (0 to 1).
        const scores = new Map<string, number>();
        for (const category of result.faceBlendshapes[index]?.categories ?? []) {
          scores.set(category.categoryName, category.score);
        }
        const score = (name: string) => scores.get(name) ?? 0;
        const lookLeft = (score("eyeLookOutLeft") + score("eyeLookInRight")) / 2;
        const lookRight = (score("eyeLookInLeft") + score("eyeLookOutRight")) / 2;
        const lookUp = (score("eyeLookUpLeft") + score("eyeLookUpRight")) / 2;
        const lookDown = (score("eyeLookDownLeft") + score("eyeLookDownRight")) / 2;

        // Head rotation from the column-major 4x4 facial transformation matrix.
        const matrix = result.facialTransformationMatrixes[index]?.data ?? [];
        const toDegrees = 180 / Math.PI;
        const yaw =
          matrix.length >= 11 ? Math.atan2(matrix[8] ?? 0, matrix[10] ?? 1) * toDegrees : 0;
        const pitch =
          matrix.length >= 10
            ? Math.asin(Math.max(-1, Math.min(1, -(matrix[9] ?? 0)))) * toDegrees
            : 0;

        faces.push({
          box: { x: minX, y: minY, width: maxX - minX, height: maxY - minY },
          signals: {
            yawDegrees: Number.isFinite(yaw) ? yaw : 0,
            pitchDegrees: Number.isFinite(pitch) ? pitch : 0,
            gazeOffset: Math.max(lookLeft, lookRight, lookUp, lookDown * 0.85),
            eyeClosure: (score("eyeBlinkLeft") + score("eyeBlinkRight")) / 2,
          },
        });
      });
      return faces;
    },
    close: () => landmarker.close(),
  };
}
