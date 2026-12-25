// Attention Analytics: detailed session-level visual engagement, head pose, gaze,
// eye closure, processing performance, and detection reliability statistics.
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { ProgressBar } from "@/components/common/ProgressBar";
import { SectionCard } from "@/components/common/SectionCard";
import { StatStrip } from "@/components/common/StatStrip";
import { StatusBadge } from "@/components/common/StatusBadge";
import { AttentionChart } from "@/components/reports/AttentionChart";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { attentionBand } from "@/lib/attention";
import { useBatches } from "@/lib/batch-store";
import { formatDate, formatPercent } from "@/lib/format";
import { pageHead } from "@/lib/page-head";
import { formatDuration, summariseSession } from "@/lib/session-report";
import { useLiveSessions } from "@/lib/session-store";
import {
  resolveReportForSession,
  sessionDurationSeconds,
  useMonitoringSessions,
  useSessionAlerts,
  useSessionAnalyticsList,
} from "@/lib/workflow-store";

export const Route = createFileRoute("/_owner/attention-analytics")({
  validateSearch: (search: Record<string, unknown>): { session?: string } => {
    const value = search["session"];
    return typeof value === "string" ? { session: value } : {};
  },
  head: () =>
    pageHead(
      "Attention Analytics",
      "Inspect head pose, gaze, eye closure, detection reliability, and engagement trends per session.",
    ),
  component: AttentionAnalyticsPage,
});

function AttentionAnalyticsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const batches = useBatches();
  const sessions = useMonitoringSessions();
  const analyticsList = useSessionAnalyticsList();
  const alerts = useSessionAlerts();
  const liveReports = useLiveSessions();

  const session =
    sessions.find((s) => s.id === search.session || s.reportId === search.session) ?? sessions[0];

  if (!session) {
    return (
      <>
        <PageHeader title="Attention Analytics" description="No session data available yet" />
        <div className="rounded-md border bg-card">
          <EmptyState
            title="No sessions recorded"
            description="Start a session from My Classes to generate real on-device attention analytics."
          />
        </div>
      </>
    );
  }

  const className = (id: string) => batches.find((b) => b.id === id)?.name ?? "Class";
  const report = resolveReportForSession(session, liveReports);
  const summary = report ? summariseSession(report) : null;
  const analytics =
    analyticsList.find((a) => a.sessionId === session.id) ??
    (report ? analyticsList.find((a) => a.sessionId === report.id) : undefined);
  const sessionAlertCount = alerts.filter((a) => a.sessionId === session.id).length;

  return (
    <>
      <PageHeader
        title="Attention Analytics"
        description={`${className(session.classId)} · ${session.title} · ${formatDate(session.startedAt.slice(0, 10))}`}
        actions={
          <>
            <Select
              value={session.id}
              onValueChange={(id) => navigate({ to: ".", search: { session: id } })}
            >
              <SelectTrigger aria-label="Session" className="h-9 w-full bg-card sm:w-80">
                <SelectValue>
                  {className(session.classId)} · {session.title}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {sessions.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {className(item.classId)} · {item.title} (
                    {item.dataOrigin === "demo"
                      ? "Demo"
                      : item.status === "active"
                        ? "Live"
                        : "Recorded"}
                    )
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {report && (
              <Button asChild variant="outline" size="sm">
                <Link to="/session-reports" search={{ session: report.id }}>
                  Open report
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </Button>
            )}
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <StatusBadge tone={session.dataOrigin === "live" ? "success" : "neutral"}>
          {session.dataOrigin === "live"
            ? "Measured on-device"
            : "Demo data (until Python backend connects)"}
        </StatusBadge>
        <span>
          Source:{" "}
          {session.videoSource === "screen"
            ? "Online meeting tab"
            : session.videoSource === "file"
              ? "Video file"
              : "Live webcam"}{" "}
          ({session.cameraLabel})
        </span>
        <span>· Duration: {formatDuration(sessionDurationSeconds(session, report))}</span>
        <span>· Linked alerts: {sessionAlertCount}</span>
      </div>

      <StatStrip
        stats={[
          {
            label: "Average engagement",
            value: summary ? formatPercent(summary.average) : "—",
            detail: summary ? attentionBand(summary.average).label : "No face readings",
            ...(summary ? { tone: attentionBand(summary.average).tone } : {}),
          },
          {
            label: "Head pose focused",
            value: analytics ? `${Math.round(analytics.headPoseFocusedPercent)}%` : "—",
            detail: analytics
              ? `${Math.round(analytics.headPoseTurnedPercent)}% turned away`
              : "No analytics yet",
          },
          {
            label: "Eye closure rate",
            value: analytics ? `${analytics.eyeClosureRatePercent}%` : "—",
            detail: analytics
              ? `${analytics.drowsyEventsCount} drowsy event(s)`
              : "No analytics yet",
            tone: analytics && analytics.drowsyEventsCount > 2 ? "warning" : "neutral",
          },
          {
            label: "Uncertain detections",
            value: analytics ? String(analytics.uncertainDetectionsCount) : "—",
            detail: analytics
              ? `of ${analytics.totalReadings} reading buckets`
              : "No analytics yet",
          },
        ]}
      />

      <SectionCard
        title="Engagement over time"
        description={
          report
            ? "Aggregate visual engagement estimate across the session"
            : "No timeline recorded yet"
        }
        action={
          <StatusBadge tone={session.dataOrigin === "live" ? "success" : "neutral"}>
            {session.dataOrigin === "live" ? "Live" : "Demo data"}
          </StatusBadge>
        }
        className="mt-4"
      >
        <div className="px-4 py-4">
          {report ? (
            <AttentionChart session={report} />
          ) : (
            <EmptyState
              title="Timeline unavailable"
              description="End the active monitoring session or record readings to display the timeline graph."
            />
          )}
        </div>
      </SectionCard>

      <div className="mt-4 grid gap-4 @3xl:grid-cols-2">
        {/* Head pose & gaze stats */}
        <SectionCard
          title="Head pose & gaze estimates"
          description="Visual orientation toward the board or screen"
        >
          {analytics ? (
            <dl className="divide-y px-4 py-2 text-sm">
              <div className="py-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <dt className="font-medium text-foreground">Head pose focused</dt>
                  <dd className="tabular-nums">{Math.round(analytics.headPoseFocusedPercent)}%</dd>
                </div>
                <ProgressBar
                  value={analytics.headPoseFocusedPercent}
                  label="Head pose focused"
                  tone="success"
                  className="mt-1.5"
                />
              </div>
              <div className="py-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <dt className="font-medium text-foreground">Head pose turned away</dt>
                  <dd className="tabular-nums">{Math.round(analytics.headPoseTurnedPercent)}%</dd>
                </div>
                <ProgressBar
                  value={analytics.headPoseTurnedPercent}
                  label="Head pose turned away"
                  tone="warning"
                  className="mt-1.5"
                />
              </div>
              <div className="py-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <dt className="font-medium text-foreground">Gaze on board / screen</dt>
                  <dd className="tabular-nums">
                    {analytics.gazeOnBoardPercent === null
                      ? "Unavailable"
                      : `${Math.round(analytics.gazeOnBoardPercent)}%`}
                  </dd>
                </div>
                {analytics.gazeOnBoardPercent !== null && (
                  <ProgressBar
                    value={analytics.gazeOnBoardPercent}
                    label="Gaze on board"
                    tone="success"
                    className="mt-1.5"
                  />
                )}
              </div>
            </dl>
          ) : (
            <EmptyState
              title="No pose/gaze summary yet"
              description="Available once a live session completes or demo data is loaded."
            />
          )}
        </SectionCard>

        {/* Eye closure, confidence & performance */}
        <SectionCard
          title="Eye closure & detection reliability"
          description="Processing speed, coverage, and model confidence availability"
        >
          {analytics ? (
            <dl className="divide-y text-sm">
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Eye closure rate</dt>
                <dd className="font-medium tabular-nums">{analytics.eyeClosureRatePercent}%</dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Drowsiness alerts (&gt; 1.5s closed)</dt>
                <dd className="font-medium tabular-nums">{analytics.drowsyEventsCount}</dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Average processing FPS</dt>
                <dd className="font-medium tabular-nums">{analytics.avgFps} FPS</dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Detection confidence</dt>
                <dd className="font-medium tabular-nums">
                  {analytics.avgConfidencePercent === null
                    ? "Not reported (awaiting backend)"
                    : `${Math.round(analytics.avgConfidencePercent)}%`}
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Valid / total readings</dt>
                <dd className="font-medium tabular-nums">
                  {analytics.validReadings} / {analytics.totalReadings}
                </dd>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <dt className="text-muted-foreground">Uncertain / no-face detections</dt>
                <dd className="font-medium tabular-nums">{analytics.uncertainDetectionsCount}</dd>
              </div>
            </dl>
          ) : (
            <EmptyState
              title="No reliability metrics yet"
              description="Available after completing a monitored session."
            />
          )}
        </SectionCard>
      </div>
    </>
  );
}
