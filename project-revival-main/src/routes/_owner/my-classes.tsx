// My Classes: create/edit/delete classes, configure camera source, view previous sessions,
// and launch a new connected monitoring session directly into Live Monitor.
import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, ChevronRight, Play, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { ProgressBar } from "@/components/common/ProgressBar";
import { SectionCard } from "@/components/common/SectionCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import { StartSessionDialog } from "@/components/workflow/StartSessionDialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Batch, VideoSourceType } from "@/data/types";
import { useToday } from "@/hooks/use-today";
import { attentionBand } from "@/lib/attention";
import { useAuth } from "@/lib/auth-store";
import { deleteBatch, upsertBatch, useBatches } from "@/lib/batch-store";
import { formatDate, formatPercent } from "@/lib/format";
import { pageHead } from "@/lib/page-head";
import { isClassDay } from "@/lib/schedule";
import { formatDuration, summariseSession } from "@/lib/session-report";
import { useLiveSessions } from "@/lib/session-store";
import {
  getClassCameraConfig,
  removeClassCameraConfig,
  resolveReportForSession,
  saveClassCameraConfig,
  sessionDurationSeconds,
  useClassCameraConfigs,
  useMonitoringSessions,
} from "@/lib/workflow-store";
import { loadStarterClassesForUser } from "@/lib/workspace-sync";

export const Route = createFileRoute("/_owner/my-classes")({
  validateSearch: (search: Record<string, unknown>): { class?: string } => {
    const value = search["class"];
    return typeof value === "string" ? { class: value } : {};
  },
  head: () =>
    pageHead(
      "My Classes",
      "Manage your classes, configure camera sources, review past sessions, and start a new monitoring session.",
    ),
  component: MyClassesPage,
});

function MyClassesPage() {
  const search = Route.useSearch();
  const today = useToday();
  const user = useAuth();
  const batches = useBatches();
  const cameraConfigs = useClassCameraConfigs();
  const allSessions = useMonitoringSessions();
  const liveReports = useLiveSessions();

  const [editing, setEditing] = useState<Batch | null>(null);
  const [selectedClassId, setSelectedClassId] = useState<string | null>(search.class ?? null);
  const [sessionDialogBatch, setSessionDialogBatch] = useState<Batch | null>(null);
  const [seeding, setSeeding] = useState(false);

  const selectedBatch = batches.find((b) => b.id === selectedClassId) ?? batches[0] ?? null;

  const classSessions = selectedBatch
    ? allSessions.filter((s) => s.classId === selectedBatch.id)
    : [];

  const meetingToday = today
    ? batches.filter((batch) => isClassDay(batch.schedule, today)).length
    : null;

  async function handleSeedStarter() {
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

  return (
    <>
      <PageHeader
        title="My Classes"
        description={
          meetingToday === null
            ? `${batches.length} classes configured`
            : `${batches.length} classes · ${meetingToday} scheduled today`
        }
        actions={
          <Button
            size="sm"
            onClick={() =>
              setEditing({
                id: `class-${Date.now()}`,
                name: "",
                subject: "",
                classLevel: "",
                schedule: "",
                teacher: user?.name ?? "",
                capacity: 30,
              })
            }
          >
            <Plus className="size-4" strokeWidth={1.75} aria-hidden="true" />
            Create class
          </Button>
        }
      />

      {editing && <ClassForm batch={editing} onClose={() => setEditing(null)} />}

      <div className="overflow-hidden rounded-md border bg-card">
        {batches.length === 0 ? (
          <div className="flex flex-col items-center gap-3 pb-6">
            <EmptyState
              title="No classes yet"
              description="Create your first class (for example, Class 10 Mathematics) or load starter demo classes."
            />
            {user?.emailVerified && (
              <Button
                variant="outline"
                size="sm"
                disabled={seeding}
                onClick={() => void handleSeedStarter()}
              >
                {seeding ? "Loading…" : "Load starter classes"}
              </Button>
            )}
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Class</TableHead>
                <TableHead className="hidden @2xl:table-cell">Camera / source</TableHead>
                <TableHead className="hidden @xl:table-cell">Sessions</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {batches.map((batch) => {
                const cam = cameraConfigs.find((c) => c.batchId === batch.id);
                const sessionsForClass = allSessions.filter((s) => s.classId === batch.id);
                const activeForClass = sessionsForClass.find((s) => s.status === "active");
                const isSelected = selectedBatch?.id === batch.id;

                return (
                  <TableRow
                    key={batch.id}
                    className={isSelected ? "bg-muted/40" : undefined}
                    onClick={() => setSelectedClassId(batch.id)}
                  >
                    <TableCell className="cursor-pointer">
                      <div className="max-w-60 @xl:max-w-none">
                        <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                          <span className="truncate">{batch.name}</span>
                          {activeForClass && <StatusBadge tone="success">Active</StatusBadge>}
                          {today && isClassDay(batch.schedule, today) && (
                            <StatusBadge tone="info" className="bg-highlight/25">
                              Today
                            </StatusBadge>
                          )}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {batch.subject} · {batch.schedule}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden @2xl:table-cell">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Camera className="size-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">{cam?.cameraLabel ?? "Default camera"}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden text-xs tabular-nums text-muted-foreground @xl:table-cell">
                      {sessionsForClass.length}{" "}
                      {sessionsForClass.length === 1 ? "session" : "sessions"}
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="inline-flex flex-wrap items-center justify-end gap-1">
                        {activeForClass ? (
                          <Button asChild size="sm" variant="secondary">
                            <Link
                              to="/live-monitor"
                              search={{ class: batch.id, session: activeForClass.id }}
                            >
                              <Play className="size-3.5" aria-hidden="true" />
                              Live
                            </Link>
                          </Button>
                        ) : (
                          <Button size="sm" onClick={() => setSessionDialogBatch(batch)}>
                            <Play className="size-3.5" aria-hidden="true" />
                            Start Session
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" onClick={() => setEditing(batch)}>
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`View sessions for ${batch.name}`}
                          onClick={() => setSelectedClassId(batch.id)}
                        >
                          <ChevronRight className="size-4" aria-hidden="true" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" aria-label={`Delete ${batch.name}`}>
                              <Trash2 className="size-3.5 text-destructive" aria-hidden="true" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete {batch.name}?</AlertDialogTitle>
                              <AlertDialogDescription>
                                This removes the class and its camera configuration. Existing
                                session reports remain available in Session History.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => {
                                  deleteBatch(batch.id);
                                  removeClassCameraConfig(batch.id);
                                  if (selectedClassId === batch.id) setSelectedClassId(null);
                                  toast.success("Class removed");
                                }}
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>

      {/* Selected class sessions panel */}
      {selectedBatch && (
        <SectionCard
          title={`${selectedBatch.name} — Sessions`}
          description={`${selectedBatch.subject} · Camera: ${
            cameraConfigs.find((c) => c.batchId === selectedBatch.id)?.cameraLabel ??
            "Default camera"
          }`}
          action={
            <Button size="sm" onClick={() => setSessionDialogBatch(selectedBatch)}>
              <Play className="size-3.5" aria-hidden="true" />
              Start New Session
            </Button>
          }
          className="mt-4"
        >
          {classSessions.length === 0 ? (
            <EmptyState
              title="No sessions for this class yet"
              description="Click Start New Session to configure your video source, confirm consent, and launch Live Monitor."
            />
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Session</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden @xl:table-cell">Duration</TableHead>
                  <TableHead className="hidden @xl:table-cell">Engagement</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classSessions.map((sess) => {
                  const report = resolveReportForSession(sess, liveReports);
                  const summary = report ? summariseSession(report) : null;
                  return (
                    <TableRow key={sess.id}>
                      <TableCell>
                        <p className="text-sm font-medium">{sess.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(sess.startedAt.slice(0, 10))} · {sess.cameraLabel}
                        </p>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <StatusBadge tone={sess.status === "active" ? "success" : "neutral"}>
                            {sess.status === "active" ? "Active" : "Completed"}
                          </StatusBadge>
                          {sess.dataOrigin === "demo" && (
                            <StatusBadge tone="neutral">Demo data</StatusBadge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-xs tabular-nums text-muted-foreground @xl:table-cell">
                        {formatDuration(sessionDurationSeconds(sess, report))}
                      </TableCell>
                      <TableCell className="hidden @xl:table-cell">
                        {summary ? (
                          <div className="flex items-center gap-2">
                            <ProgressBar
                              value={summary.average}
                              label={`${sess.title} engagement`}
                              tone={attentionBand(summary.average).tone}
                              className="w-20"
                            />
                            <span className="text-xs tabular-nums">
                              {formatPercent(summary.average)}
                            </span>
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {sess.status === "active" ? (
                          <Button asChild size="sm">
                            <Link
                              to="/live-monitor"
                              search={{ class: selectedBatch.id, session: sess.id }}
                            >
                              Open Monitor
                            </Link>
                          </Button>
                        ) : report ? (
                          <Button asChild size="sm" variant="outline">
                            <Link to="/session-reports" search={{ session: report.id }}>
                              View report
                            </Link>
                          </Button>
                        ) : (
                          <Button asChild size="sm" variant="ghost">
                            <Link to="/attention-analytics" search={{ session: sess.id }}>
                              Analytics
                            </Link>
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </SectionCard>
      )}

      <StartSessionDialog
        batch={sessionDialogBatch}
        open={Boolean(sessionDialogBatch)}
        onOpenChange={(open) => {
          if (!open) setSessionDialogBatch(null);
        }}
      />
    </>
  );
}

function ClassForm({ batch, onClose }: { batch: Batch; onClose: () => void }) {
  const existingCam = getClassCameraConfig(batch.id);
  const [form, setForm] = useState(batch);
  const [sourceType, setSourceType] = useState<VideoSourceType>(
    existingCam?.sourceType ?? "webcam",
  );
  const [cameraId, setCameraId] = useState(existingCam?.cameraId ?? "cam-default");
  const [cameraLabel, setCameraLabel] = useState(existingCam?.cameraLabel ?? "Default camera");

  const field = (key: keyof Batch, label: string, placeholder: string, type = "text") => (
    <label className="grid gap-1 text-sm">
      <span>{label}</span>
      <input
        required
        type={type}
        min={type === "number" ? 1 : undefined}
        max={type === "number" ? 500 : undefined}
        placeholder={placeholder}
        value={String(form[key])}
        onChange={(event) =>
          setForm({
            ...form,
            [key]: key === "capacity" ? Number(event.target.value) : event.target.value,
          })
        }
        className="h-9 rounded-md border bg-background px-2"
      />
    </label>
  );

  return (
    <form
      className="mb-4 grid gap-3 rounded-md border bg-card p-4 @xl:grid-cols-3"
      onSubmit={(event) => {
        event.preventDefault();
        upsertBatch(form);
        saveClassCameraConfig({
          batchId: form.id,
          sourceType,
          cameraId: cameraId.trim() || "default",
          cameraLabel: cameraLabel.trim() || "Default camera",
        });
        toast.success(batch.name ? "Class updated" : "Class created");
        onClose();
      }}
    >
      <p className="text-sm font-semibold @xl:col-span-3">
        {batch.name ? "Edit class & camera source" : "Create new class"}
      </p>
      {field("name", "Class name", "e.g. Class 10 Mathematics")}
      {field("subject", "Subject", "e.g. Mathematics")}
      {field("classLevel", "Grade / level", "e.g. Class 10")}
      {field("teacher", "Teacher", "e.g. Mrs. Kavita Deshpande")}
      {field("schedule", "Schedule", "e.g. Mon to Fri · 9:00–10:00 AM")}
      {field("capacity", "Room capacity (seats)", "30", "number")}

      <label className="grid gap-1 text-sm">
        <span>Default video source</span>
        <Select value={sourceType} onValueChange={(v) => setSourceType(v as VideoSourceType)}>
          <SelectTrigger className="h-9 bg-background">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="webcam">Live webcam</SelectItem>
            <SelectItem value="screen">Online meeting tab</SelectItem>
            <SelectItem value="file">Video file (CCTV)</SelectItem>
          </SelectContent>
        </Select>
      </label>
      <label className="grid gap-1 text-sm">
        <span>Camera / source ID</span>
        <input
          value={cameraId}
          onChange={(e) => setCameraId(e.target.value)}
          placeholder="cam-room-101"
          className="h-9 rounded-md border bg-background px-2"
        />
      </label>
      <label className="grid gap-1 text-sm">
        <span>Camera / source label</span>
        <input
          value={cameraLabel}
          onChange={(e) => setCameraLabel(e.target.value)}
          placeholder="Room 101 · Front Board Camera"
          className="h-9 rounded-md border bg-background px-2"
        />
      </label>

      <div className="flex gap-2 @xl:col-span-3">
        <Button type="submit" size="sm">
          Save class
        </Button>
        <Button type="button" size="sm" variant="outline" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
