// Modal workflow for starting a new classroom monitoring session.
// Checks privacy/consent confirmation and prevents accidental duplicate active sessions on the same camera.
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Batch, MonitoringSession, VideoSourceType } from "@/data/types";
import { cameraUnlocked } from "@/lib/privacy";
import { usePrivacyState } from "@/lib/privacy-store";
import {
  findActiveSessionForCamera,
  getClassCameraConfig,
  saveClassCameraConfig,
  startMonitoringSession,
} from "@/lib/workflow-store";

type StartSessionDialogProps = {
  batch: Batch | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function StartSessionDialog({ batch, open, onOpenChange }: StartSessionDialogProps) {
  const navigate = useNavigate();
  const { consent } = usePrivacyState();
  const savedConfig = batch ? getClassCameraConfig(batch.id) : undefined;

  const [title, setTitle] = useState("");
  const [videoSource, setVideoSource] = useState<VideoSourceType>(
    savedConfig?.sourceType ?? "webcam",
  );
  const [cameraId, setCameraId] = useState(savedConfig?.cameraId ?? "default");
  const [cameraLabel, setCameraLabel] = useState(savedConfig?.cameraLabel ?? "Default camera");
  const [privacyAck, setPrivacyAck] = useState(true);
  const [consentAck, setConsentAck] = useState(false);
  const [conflict, setConflict] = useState<MonitoringSession | null>(null);

  // Keep form aligned when opening for a different class.
  const [trackedBatchId, setTrackedBatchId] = useState<string | null>(null);
  if (open && batch && trackedBatchId !== batch.id) {
    const cfg = getClassCameraConfig(batch.id);
    const unlocked = cameraUnlocked(consent.find((r) => r.batchId === batch.id));
    setTrackedBatchId(batch.id);
    setTitle(`${batch.subject} Lecture`);
    setVideoSource(cfg?.sourceType ?? "webcam");
    setCameraId(cfg?.cameraId ?? "default");
    setCameraLabel(cfg?.cameraLabel ?? "Default camera");
    setPrivacyAck(true);
    setConsentAck(unlocked);
    setConflict(null);
  }
  if (!open && trackedBatchId !== null) {
    setTrackedBatchId(null);
  }

  if (!batch) return null;

  const classConsentRecord = consent.find((r) => r.batchId === batch.id);
  const unlocked = cameraUnlocked(classConsentRecord);
  const activeConflict = conflict ?? findActiveSessionForCamera(cameraId, videoSource) ?? null;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!batch) return;
    if (!privacyAck) {
      toast.error("Confirm the privacy reminder before starting.");
      return;
    }

    // Persist camera source preference on the class.
    saveClassCameraConfig({
      batchId: batch.id,
      sourceType: videoSource,
      cameraId: cameraId.trim() || "default",
      cameraLabel: cameraLabel.trim() || "Default camera",
    });

    const result = startMonitoringSession({
      classId: batch.id,
      title: title.trim() || `${batch.subject} Lecture`,
      videoSource,
      cameraId: cameraId.trim() || "default",
      cameraLabel: cameraLabel.trim() || "Default camera",
      consentConfirmed: consentAck || unlocked,
      privacyAcknowledged: privacyAck,
    });

    if (result.conflict) {
      setConflict(result.conflict);
      toast.error("This camera is already active in another session.");
      return;
    }

    if (result.session) {
      onOpenChange(false);
      toast.success("Session started — opening Live Monitor");
      void navigate({
        to: "/live-monitor",
        search: { class: batch.id, session: result.session.id },
      });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Start New Session</DialogTitle>
          <DialogDescription>
            {batch.name} · {batch.subject}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="session-title">Session topic / title</Label>
            <Input
              id="session-title"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Trigonometry — Practice Set"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="session-source">Video source</Label>
              <Select
                value={videoSource}
                onValueChange={(val) => {
                  setVideoSource(val as VideoSourceType);
                  setConflict(null);
                }}
              >
                <SelectTrigger id="session-source">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="webcam">Live webcam</SelectItem>
                  <SelectItem value="screen">Online meeting tab</SelectItem>
                  <SelectItem value="file">Video file (CCTV)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="session-camera-id">Camera / source ID</Label>
              <Input
                id="session-camera-id"
                value={cameraId}
                onChange={(e) => {
                  setCameraId(e.target.value);
                  setConflict(null);
                }}
                placeholder="cam-room-101"
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="session-camera-label">Camera / source label</Label>
            <Input
              id="session-camera-label"
              value={cameraLabel}
              onChange={(e) => setCameraLabel(e.target.value)}
              placeholder="Room 101 · Front Board Camera"
            />
          </div>

          {activeConflict && (
            <div
              role="alert"
              className="rounded-md border border-l-4 border-l-warning bg-muted/40 px-3 py-2 text-xs"
            >
              <p className="flex items-center gap-1.5 font-medium text-foreground">
                <AlertTriangle className="size-3.5 text-warning" aria-hidden="true" />
                Camera already active in another session
              </p>
              <p className="mt-1 text-muted-foreground">
                &ldquo;{activeConflict.title}&rdquo; is currently using camera{" "}
                <span className="font-medium">{activeConflict.cameraId}</span>. End that session
                first or pick a different source.
              </p>
              <Button asChild size="sm" variant="outline" className="mt-2 h-7 text-xs">
                <Link
                  to="/live-monitor"
                  search={{ class: activeConflict.classId, session: activeConflict.id }}
                  onClick={() => onOpenChange(false)}
                >
                  Open active session
                </Link>
              </Button>
            </div>
          )}

          <div className="grid gap-2.5 rounded-md border bg-muted/30 p-3 text-xs">
            <p className="flex items-center gap-1.5 font-medium text-foreground">
              <ShieldCheck className="size-4 text-success" aria-hidden="true" />
              Privacy & consent confirmation
            </p>
            <label className="flex items-start gap-2">
              <Checkbox
                checked={privacyAck}
                onCheckedChange={(checked) => setPrivacyAck(Boolean(checked))}
              />
              <span className="leading-snug text-muted-foreground">
                Processing stays on-device in browser memory. No raw video or student identity is
                stored. Used as a teaching aid only.
              </span>
            </label>
            <label className="flex items-start gap-2">
              <Checkbox
                checked={consentAck}
                onCheckedChange={(checked) => setConsentAck(Boolean(checked))}
              />
              <span className="leading-snug text-muted-foreground">
                {unlocked
                  ? `Parent consent is verified for this class (${classConsentRecord?.consents}/${classConsentRecord?.students} forms).`
                  : "Consent is still pending — session will open in preview mode until consent is logged in Privacy & Consent."}
              </span>
            </label>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!privacyAck || Boolean(activeConflict)}>
              Start monitoring
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
