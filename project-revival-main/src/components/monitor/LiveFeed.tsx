// The camera card on the Live Monitor: the live picture with a box around each face,
// and the switch that blurs faces.
import { ExternalLink, Loader2, SunDim, VideoOff } from "lucide-react";
import type { RefObject } from "react";

import { SectionCard } from "@/components/common/SectionCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { formatElapsed } from "@/lib/session-report";
import { cn } from "@/lib/utils";
import type { MonitorSnapshot } from "./use-attention-monitor";

type LiveFeedProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  snapshot: MonitorSnapshot;
  blurFaces: boolean;
  blurLocked: boolean; // true while Anonymized Mode blurs the whole picture
  onBlurChange: (on: boolean) => void;
  onRetryModel?: () => void;
  className?: string;
};

const legend = [
  { label: "Attentive", colour: "bg-success" },
  { label: "Distracted", colour: "bg-destructive" },
  { label: "Drowsy", colour: "bg-warning" },
];

export function LiveFeed({
  videoRef,
  canvasRef,
  snapshot,
  blurFaces,
  blurLocked,
  onBlurChange,
  onRetryModel,
  className,
}: LiveFeedProps) {
  const live = snapshot.phase === "live";
  const sourceLabel =
    snapshot.source === "screen"
      ? "Meeting tab"
      : snapshot.source === "file"
        ? "Video file"
        : "Webcam";
  const statusNote = live
    ? snapshot.previewOnly
      ? `${sourceLabel} preview · ${formatElapsed(snapshot.elapsedSeconds)} (not recorded)`
      : snapshot.modelStatus === "loading"
        ? `${sourceLabel} · ${formatElapsed(snapshot.elapsedSeconds)} · Loading face model…`
        : snapshot.modelStatus === "error"
          ? `${sourceLabel} · ${formatElapsed(snapshot.elapsedSeconds)} · Face model unavailable`
          : `${sourceLabel} · Running ${formatElapsed(snapshot.elapsedSeconds)}`
    : undefined;

  const openHref = typeof window !== "undefined" ? window.location.href : undefined;

  return (
    <SectionCard
      title="Live classroom feed"
      {...(statusNote ? { description: statusNote } : {})}
      action={
        <div className="flex items-center gap-2">
          <Label htmlFor="blur-faces" className="text-xs font-normal text-muted-foreground">
            Blur faces
          </Label>
          <Switch
            id="blur-faces"
            checked={blurFaces}
            disabled={blurLocked}
            onCheckedChange={onBlurChange}
          />
        </div>
      }
      {...(className ? { className } : {})}
    >
      <div className="relative aspect-video bg-foreground">
        {/* The camera/video plays into this hidden element; each frame is drawn onto the canvas with
            blur and status boxes already applied, so unblurred faces never reach the screen. */}
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          aria-hidden="true"
          className="absolute inset-0 size-full object-contain opacity-0"
        />
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Live video picture with a box around each detected face"
          className={cn("absolute inset-0 size-full object-contain", !live && "hidden")}
        />
        {live && snapshot.modelStatus === "loading" && (
          <div className="pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1.5 rounded bg-foreground/75 px-2.5 py-1 text-xs text-background">
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            Feed connected · loading face model…
          </div>
        )}
        {live && snapshot.modelStatus === "error" && (
          <div className="absolute inset-x-2 top-2 flex flex-wrap items-center justify-between gap-2 rounded bg-foreground/85 px-3 py-1.5 text-xs text-background">
            <span>Feed connected · face detection failed to load</span>
            {onRetryModel && (
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="h-6 px-2 text-xs"
                onClick={onRetryModel}
              >
                Retry model
              </Button>
            )}
          </div>
        )}
        {live &&
          snapshot.modelStatus === "ready" &&
          (snapshot.lighting === "dim" || snapshot.lighting === "backlit") && (
            <div className="pointer-events-none absolute right-2 top-2 inline-flex items-center gap-1.5 rounded bg-foreground/75 px-2.5 py-1 text-xs text-background">
              <SunDim className="size-3.5 text-warning" aria-hidden="true" />
              {snapshot.lighting === "dim" ? "Low room light" : "Strong backlighting"}
            </div>
          )}
        {live && blurLocked && (
          <p className="pointer-events-none absolute bottom-2 left-2 rounded bg-foreground/70 px-2 py-0.5 text-[11px] text-background/90">
            Full-frame blur is on (Anonymized Mode) — toggle it off above to view the clear feed.
          </p>
        )}
        {!live && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center text-background">
            <VideoOff className="size-6 opacity-70" strokeWidth={1.5} aria-hidden="true" />
            <p className="text-sm font-medium">
              {snapshot.phase === "starting"
                ? `Connecting ${sourceLabel.toLowerCase()}…`
                : snapshot.phase === "error"
                  ? `${sourceLabel} could not connect`
                  : "No video feed active"}
            </p>
            <p className="max-w-md text-xs opacity-75">
              {snapshot.phase === "starting"
                ? "Approve the browser permission prompt if shown."
                : snapshot.phase === "error" && snapshot.error
                  ? snapshot.error
                  : "Use your Webcam, share an online Meeting tab, or choose a recorded CCTV/lecture Video file."}
            </p>
            {snapshot.phase === "error" && snapshot.isPermissionError && openHref && (
              <Button asChild size="sm" variant="secondary" className="mt-1">
                <a href={openHref} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  Open in new tab
                </a>
              </Button>
            )}
          </div>
        )}
      </div>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t px-4 py-2 text-xs text-muted-foreground">
        {legend.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={cn("size-2 rounded-[2px]", item.colour)} />
            {item.label}
          </li>
        ))}
        {live && (
          <li className="ml-auto tabular-nums">
            Lighting:{" "}
            <span className="font-medium capitalize text-foreground">
              {snapshot.lighting === "unknown" ? "Checking…" : snapshot.lighting}
            </span>
          </li>
        )}
      </ul>
    </SectionCard>
  );
}
