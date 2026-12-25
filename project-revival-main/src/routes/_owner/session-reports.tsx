// Session Reports: full post-session summary with engagement timeline, important timestamps,
// eye closure statistics, processing performance, detection reliability, linked alerts, and CSV/PDF export.
import { createFileRoute, Link } from "@tanstack/react-router";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";
import { StatStrip } from "@/components/common/StatStrip";
import { StatusBadge } from "@/components/common/StatusBadge";
import { AttentionChart } from "@/components/reports/AttentionChart";
import { ExportReportButton } from "@/components/reports/ExportReportButton";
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
import { sampleSessions } from "@/data/sessions";
import { ATTENTION_RULES, attentionBand } from "@/lib/attention";
import { useAuth } from "@/lib/auth-store";
import { useBatches } from "@/lib/batch-store";
import { formatDate, formatPercent } from "@/lib/format";
import { load, save } from "@/lib/local-store";
import { pageHead } from "@/lib/page-head";
import {
  clockTime,
  findDips,
  formatDuration,
  formatElapsed,
  sessionLengthSeconds,
  sessionStats,
  summariseSession,
} from "@/lib/session-report";
import { deleteLiveSession, useLiveSessions } from "@/lib/session-store";
import {
  deleteSessionCascade,
  useMonitoringSessions,
  useSessionAlerts,
  useSessionAnalyticsList,
} from "@/lib/workflow-store";

export const Route = createFileRoute("/_owner/session-reports")({
  validateSearch: (search: Record<string, unknown>): { session?: string } => {
    const value = search["session"];
    return typeof value === "string" ? { session: value } : {};
  },
  head: () =>
    pageHead(
      "Session Reports",
      "See how class attention changed through a lecture, reliability metrics, alerts, and export CSV or PDF.",
    ),
  component: SessionReportsPage,
});

function SessionReportsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const user = useAuth();
  const liveSessions = useLiveSessions();
  const batches = useBatches();
  const workflowSessions = useMonitoringSessions();
  const analyticsList = useSessionAnalyticsList();
  const allAlerts = useSessionAlerts();

  const sessions = [...liveSessions, ...sampleSessions];
  const session =
    sessions.find((item) => item.id === search.session) ??
    (() => {
      const wf = workflowSessions.find((w) => w.id === search.session);
      if (wf?.reportId) return sessions.find((s) => s.id === wf.reportId);
      return undefined;
    })() ??
    sessions[0];

  if (!session) {
    return (
      <>
        <PageHeader title="Session Reports" description="No sessions yet" />
        <div className="rounded-md border bg-card">
          <EmptyState
            title="No sessions yet"
            description="A report appears here after a lecture is monitored."
          />
        </div>
      </>
    );
  }

  const batch = batches.find((b) => b.id === session.batchId);
  const className = (id: string) => batches.find((b) => b.id === id)?.name ?? "Class";
  const linkedWorkflow = workflowSessions.find(
    (w) => w.reportId === session.id || w.id === session.id,
  );
  const analytics =
    analyticsList.find((a) => a.sessionId === linkedWorkflow?.id) ??
    analyticsList.find((a) => a.sessionId === session.id);
  const linkedAlerts = allAlerts.filter(
    (a) => a.sessionId === linkedWorkflow?.id || a.sessionId === session.id,
  );

  const at = (offset: number) => clockTime(session.startMinute, offset);
  const summary = summariseSession(session);
  const stats = sessionStats(session);
  const dips = findDips(session);
  const isLiveRecorded = session.source === "live";

  function handleDelete() {
    if (!session) return;
    deleteLiveSession(session.id);
    if (linkedWorkflow) deleteSessionCascade(linkedWorkflow.id);
    toast.success("Session report deleted");
    const next = sessions.find((item) => item.id !== session.id);
    void navigate({ to: ".", search: next ? { session: next.id } : {} });
  }

  const sourceBadge =
    session.source === "live"
      ? {
          tone: "success" as const,
          label: user?.emailVerified ? "Live · Synced to database" : "Live · Saved locally",
        }
      : { tone: "neutral" as const, label: "Demo data" };

  return (
    <>
      <PageHeader
        title="Session Reports"
        description={`${batch?.name ?? "Class"} · ${formatDate(session.date)} · started ${at(0)} · ${formatDuration(sessionLengthSeconds(session))}`}
        actions={
          <>
            <Select
              value={session.id}
              onValueChange={(id) => navigate({ to: ".", search: { session: id } })}
            >
              <SelectTrigger aria-label="Session" className="h-9 w-full bg-card sm:w-80">
                <SelectValue>
                  {className(session.batchId)} · {formatDate(session.date)}, {at(0)}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {sessions.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {className(item.batchId)} · {formatDate(item.date)},{" "}
                    {clockTime(item.startMinute, 0)}
                    {item.source === "live" ? " (Live)" : " (Demo data)"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <ExportReportButton
              session={session}
              className={className(session.batchId)}
              analytics={analytics}
            />
            {isLiveRecorded && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" aria-label="Delete session report">
                    <Trash2
                      className="size-4 text-destructive"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete this session report?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This removes the saved class-level readings for {className(session.batchId)}{" "}
                      on {formatDate(session.date)}. This cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete}>Delete report</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </>
        }
      />

      {summary ? (
        <StatStrip
          stats={[
            {
              label: "Average engagement",
              value: formatPercent(summary.average),
              detail: `${attentionBand(summary.average).label} · ${Math.round(stats.aboveThresholdPercent)}% on target`,
              tone: attentionBand(summary.average).tone,
            },
            {
              label: "Peak engagement",
              value: formatPercent(summary.peak.percent),
              detail: `at ${at(summary.peak.offsetSeconds)} · ${formatElapsed(summary.peak.offsetSeconds)} in`,
            },
            {
              label: "Lowest dip",
              value: formatPercent(summary.lowest.percent),
              detail: `at ${at(summary.lowest.offsetSeconds)} · ${stats.validReadings}/${stats.totalReadings} readings`,
            },
            {
              label: "Avg FPS / reliability",
              value: analytics ? `${analytics.avgFps} FPS` : "—",
              detail: analytics
                ? `${analytics.uncertainDetectionsCount} uncertain reading(s)`
                : `${stats.totalReadings - stats.validReadings} no-face bucket(s)`,
            },
          ]}
        />
      ) : (
        <p className="rounded-md border bg-card px-4 py-3 text-sm text-muted-foreground">
          No faces were in view during this session.
        </p>
      )}

      {/* Session details & reliability summary */}
      <div className="mt-4 grid gap-4 @3xl:grid-cols-2">
        <SectionCard title="Session details">
          <dl className="divide-y text-sm">
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Class</dt>
              <dd className="font-medium">{batch?.name ?? "Class"}</dd>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Subject</dt>
              <dd className="font-medium">{batch?.subject ?? "—"}</dd>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Session topic</dt>
              <dd className="font-medium">{linkedWorkflow?.title ?? "Monitored lecture"}</dd>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Camera / source</dt>
              <dd className="font-medium">{linkedWorkflow?.cameraLabel ?? "On-device camera"}</dd>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Date & duration</dt>
              <dd className="font-medium tabular-nums">
                {formatDate(session.date)} · {formatDuration(sessionLengthSeconds(session))}
              </dd>
            </div>
          </dl>
        </SectionCard>

        <SectionCard
          title="Eye closure, performance & reliability"
          action={<StatusBadge tone={sourceBadge.tone}>{sourceBadge.label}</StatusBadge>}
        >
          <dl className="divide-y text-sm">
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Eye closure rate</dt>
              <dd className="font-medium tabular-nums">
                {analytics ? `${analytics.eyeClosureRatePercent}%` : "Not captured"}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Drowsiness events (&gt; 1.5s closed)</dt>
              <dd className="font-medium tabular-nums">
                {analytics ? analytics.drowsyEventsCount : "Not captured"}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Average processing FPS</dt>
              <dd className="font-medium tabular-nums">
                {analytics ? `${analytics.avgFps} FPS` : "Not captured"}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Detection reliability</dt>
              <dd className="font-medium tabular-nums">
                {stats.totalReadings > 0
                  ? `${Math.round((stats.validReadings / stats.totalReadings) * 100)}% coverage`
                  : "—"}
              </dd>
            </div>
            <div className="flex items-center justify-between px-4 py-2.5">
              <dt className="text-muted-foreground">Uncertain / no-face detections</dt>
              <dd className="font-medium tabular-nums">
                {analytics
                  ? analytics.uncertainDetectionsCount
                  : stats.totalReadings - stats.validReadings}
              </dd>
            </div>
          </dl>
        </SectionCard>
      </div>

      <SectionCard
        title="Engagement timeline"
        description={className(session.batchId)}
        action={
          <Link
            to="/attention-analytics"
            search={{ session: linkedWorkflow?.id ?? session.id }}
            className="text-xs font-medium text-brand hover:underline"
          >
            Open full analytics
          </Link>
        }
        className="mt-4"
      >
        <div className="px-4 py-4">
          <AttentionChart session={session} />
          <p className="mt-3 text-xs text-muted-foreground">
            Note: Scores estimate engagement from visual cues (head pose, gaze, eye closure) and are
            meant as a teaching aid alongside teacher observation, not as ground truth or grading.
          </p>
        </div>
      </SectionCard>

      {summary && (
        <TeacherValidationCard
          key={session.id}
          sessionId={session.id}
          systemAverage={Math.round(summary.average)}
        />
      )}

      <SectionCard
        title={`Important timestamps & dips below ${ATTENTION_RULES.lowAttentionBelowPercent}%`}
        description={dips.length === 0 ? "None in this session" : `${dips.length} in this session`}
        className="mt-4"
      >
        {dips.length === 0 ? (
          <EmptyState
            title="Attention held up"
            description={`Class attention stayed at ${ATTENTION_RULES.lowAttentionBelowPercent}% or above for the whole lecture.`}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead className="hidden @xl:table-cell">Duration</TableHead>
                <TableHead className="hidden @2xl:table-cell">Into the lecture</TableHead>
                <TableHead className="text-right">Lowest</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dips.map((dip) => {
                const dipEnd = dip.toSeconds + session.intervalSeconds;
                return (
                  <TableRow key={dip.fromSeconds}>
                    <TableCell className="tabular-nums">{at(dip.fromSeconds)}</TableCell>
                    <TableCell className="tabular-nums">{at(dipEnd)}</TableCell>
                    <TableCell className="hidden tabular-nums text-muted-foreground @xl:table-cell">
                      {formatDuration(dipEnd - dip.fromSeconds)}
                    </TableCell>
                    <TableCell className="hidden tabular-nums text-muted-foreground @2xl:table-cell">
                      {formatElapsed(dip.fromSeconds)} – {formatElapsed(dipEnd)}
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {formatPercent(dip.lowest.percent)} at {at(dip.lowest.offsetSeconds)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </SectionCard>

      {linkedAlerts.length > 0 && (
        <SectionCard
          title="Linked alerts"
          description={`${linkedAlerts.length} alert(s) triggered during this session`}
          action={
            <Link
              to="/alerts"
              search={{ session: linkedWorkflow?.id ?? session.id }}
              className="text-xs font-medium text-brand hover:underline"
            >
              Manage alerts
            </Link>
          }
          className="mt-4"
        >
          <ul className="divide-y">
            {linkedAlerts.map((alert) => (
              <li
                key={alert.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-sm"
              >
                <div>
                  <p className="font-medium">{alert.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {alert.threshold} · {formatDuration(alert.durationSeconds)} ·{" "}
                    {alert.dataOrigin === "demo" ? "Demo data" : "Live"}
                  </p>
                </div>
                <StatusBadge
                  tone={
                    alert.reviewStatus === "pending"
                      ? "warning"
                      : alert.reviewStatus === "reviewed"
                        ? "success"
                        : "neutral"
                  }
                >
                  {alert.reviewStatus}
                </StatusBadge>
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      <p className="mt-3 text-xs text-muted-foreground">
        Reports hold class-level figures only. No raw video, faces, or student names are retained.
      </p>
    </>
  );
}

const RATINGS_KEY = "edutrack.teacher-ratings";

function TeacherValidationCard({
  sessionId,
  systemAverage,
}: {
  sessionId: string;
  systemAverage: number;
}) {
  const [saved, setSaved] = useState<number | null>(() => {
    const map = load<Record<string, number>>(RATINGS_KEY, {});
    return typeof map[sessionId] === "number" ? map[sessionId] : null;
  });
  const [draft, setDraft] = useState<string>(() =>
    saved !== null ? String(saved) : String(systemAverage),
  );

  const diff = saved !== null ? systemAverage - saved : null;

  return (
    <SectionCard
      title="Teacher validation (manual baseline)"
      description="Compare your own observation of the class against the system estimate (saved in this browser)."
      className="mt-4"
    >
      <form
        className="flex flex-wrap items-end gap-3 px-4 py-3"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = Math.max(0, Math.min(100, Math.round(Number(draft))));
          if (!Number.isFinite(parsed)) return;
          const map = load<Record<string, number>>(RATINGS_KEY, {});
          save(RATINGS_KEY, { ...map, [sessionId]: parsed });
          setSaved(parsed);
          setDraft(String(parsed));
          toast.success("Manual baseline saved");
        }}
      >
        <label className="grid gap-1 text-xs text-muted-foreground">
          <span>Your observed attention (%)</span>
          <input
            type="number"
            min={0}
            max={100}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="h-9 w-28 rounded-md border bg-background px-2.5 text-sm text-foreground tabular-nums"
          />
        </label>
        <Button type="submit" size="sm" variant="outline" className="h-9">
          Save baseline
        </Button>
        {saved !== null && diff !== null && (
          <p className="text-sm text-muted-foreground">
            System: <span className="font-medium text-foreground">{systemAverage}%</span> · Teacher:{" "}
            <span className="font-medium text-foreground">{saved}%</span> · Delta:{" "}
            <span className="font-medium text-foreground">
              {diff > 0 ? `+${diff}%` : `${diff}%`}
            </span>
          </p>
        )}
      </form>
    </SectionCard>
  );
}
