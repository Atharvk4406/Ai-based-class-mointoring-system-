// Draws one camera frame onto the canvas with optional mirroring, face/full blur,
// coloured status boxes, and readable head-pose angle labels.
import { anonymousLabel, statusLabels, type AttentionStatus } from "@/lib/attention";
import type { Track } from "@/lib/face-tracker";

export type FeedColours = Record<AttentionStatus, string> & { label: string };

/** Reads the box colours from the design tokens in src/styles.css. */
export function readFeedColours(): FeedColours {
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string) => styles.getPropertyValue(name).trim();
  return {
    attentive: read("--feed-attentive") || "#22c55e",
    distracted: read("--feed-distracted") || "#ef4444",
    drowsy: read("--feed-drowsy") || "#eab308",
    label: read("--feed-label") || "#111827",
  };
}

// "all" blurs the whole picture, "faces" blurs each detected face, "none" shows raw video.
export type BlurMode = "all" | "faces" | "none";

const PATCH = 8;
let patchCanvas: HTMLCanvasElement | null = null;
const SMALL_WIDTH = 56;
let smallCanvas: HTMLCanvasElement | null = null;

export function drawFeed(
  canvas: HTMLCanvasElement,
  video: HTMLVideoElement,
  tracks: Track[],
  blur: BlurMode,
  colours: FeedColours,
  showIds: boolean,
  mirror = false,
): void {
  const width = video.videoWidth;
  const height = video.videoHeight;
  const context = canvas.getContext("2d");
  if (!context || width === 0 || height === 0) return;
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;

  // Draw the base frame (optionally mirrored for front-facing webcams).
  context.save();
  if (mirror) {
    context.translate(width, 0);
    context.scale(-1, 1);
  }
  if (blur === "all") {
    smallCanvas ??= document.createElement("canvas");
    const smallHeight = Math.max(1, Math.round((SMALL_WIDTH * height) / width));
    smallCanvas.width = SMALL_WIDTH;
    smallCanvas.height = smallHeight;
    smallCanvas.getContext("2d")?.drawImage(video, 0, 0, SMALL_WIDTH, smallHeight);
    context.imageSmoothingEnabled = true;
    context.drawImage(smallCanvas, 0, 0, SMALL_WIDTH, smallHeight, 0, 0, width, height);
  } else {
    context.drawImage(video, 0, 0, width, height);
  }
  context.restore();

  const lineWidth = Math.max(2, width / 320);
  const fontSize = Math.max(12, Math.round(width / 58));
  context.font = `600 ${fontSize}px "IBM Plex Sans", sans-serif`;
  context.textBaseline = "middle";

  for (const track of tracks) {
    const padX = track.box.width * 0.18;
    const padY = track.box.height * 0.18;
    const rawX = track.box.x - padX;
    const rawW = track.box.width + padX * 2;
    const normalizedX = mirror ? 1 - (rawX + rawW) : rawX;
    const x = Math.max(0, normalizedX * width);
    const y = Math.max(0, (track.box.y - padY) * height);
    const boxWidth = Math.min(width - x, rawW * width);
    const boxHeight = Math.min(height - y, (track.box.height + padY * 2) * height);
    if (boxWidth <= 0 || boxHeight <= 0) continue;

    if (blur === "faces") {
      // Sample the matching source patch (unmirrored coordinates).
      const srcX = Math.max(0, rawX * width);
      const srcW = Math.min(width - srcX, rawW * width);
      if (srcW > 0) {
        patchCanvas ??= document.createElement("canvas");
        patchCanvas.width = PATCH;
        patchCanvas.height = PATCH;
        const patch = patchCanvas.getContext("2d");
        if (patch) {
          patch.save();
          if (mirror) {
            patch.translate(PATCH, 0);
            patch.scale(-1, 1);
          }
          patch.drawImage(video, srcX, y, srcW, boxHeight, 0, 0, PATCH, PATCH);
          patch.restore();
          context.imageSmoothingEnabled = true;
          context.drawImage(patchCanvas, 0, 0, PATCH, PATCH, x, y, boxWidth, boxHeight);
        }
      }
    }

    const colour = colours[track.status];
    context.strokeStyle = colour;
    context.lineWidth = lineWidth;
    context.strokeRect(x, y, boxWidth, boxHeight);

    const status = statusLabels[track.status];
    const yaw = Math.round(mirror ? -track.signals.yawDegrees : track.signals.yawDegrees);
    const pitch = Math.round(track.signals.pitchDegrees);
    const text = showIds
      ? `${anonymousLabel(track.id).replace("Student ", "")} ${status} · ${yaw}°/${pitch}°`
      : status;
    const labelHeight = fontSize * 1.5;
    const labelWidth = context.measureText(text).width + fontSize * 0.8;
    const labelX = Math.min(Math.max(0, x - lineWidth / 2), Math.max(0, width - labelWidth));
    const labelY = y >= labelHeight ? y - labelHeight : y;
    context.fillStyle = colour;
    context.fillRect(labelX, labelY, labelWidth, labelHeight);
    context.fillStyle = colours.label;
    context.fillText(text, labelX + fontSize * 0.4, labelY + labelHeight / 2);
  }
}
