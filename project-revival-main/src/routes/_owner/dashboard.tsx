// Teacher Dashboard: daily command center connecting classes, active sessions,
// recent engagement summaries, alerts, and completed sessions.
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bell, Layers, Play, ScanFace } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { ProgressBar } from "@/components/common/ProgressBar";
import { SectionCard } from "@/components/common/SectionCard";
import { StatStrip } from "@/components/common/StatStrip";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Button } from "@/components/ui/button";
import { useToday } from "@/hooks/use-today";
import { attentionBand } from "@/lib/attention";
import { useBatches } from "@/lib/batch-store";
import { formatDate, formatPercent } from "@/lib/format";
import { pageHead } from "@/lib/page-head";
import { formatDuration, summariseSession } from "@/lib/session-report";
import { useLiveSessions } from "@/lib/session-store";
import {
  resolveReportForSession,
  sessionDurationSeconds,
  useActiveSessions,
  useMonitoringSessions,
  useSessionAlerts,
} from "@/lib/workflow-store";

export const Route = createFileRoute("/_owner/dashboard")({
  head: () =>
    pageHead(
      "Dashboard",
      "Daily overview of classes, active monitoring sessions, alerts, and recent session summaries.",
    ),
  component: DashboardPage,
});

function DashboardPage() {
  const today = useToday();
  const todayIso = today ?? "";
  const batches = useBatches();
  const sessions = useMonitoringSessions();
  const activeSessions = useActiveSessions();
  const alerts = useSessionAlerts();
  const liveReports = useLiveSessions();

  const completedSessions = sessions.filter((s) => s.status === "completed");
  const todaysSessions = todayIso
    ? sessions.filter((s) => s.startedAt.slice(0, 10) === todayIso)
    : [];
  const pendingAlerts = alerts.filter((a) => a.reviewStatus === "pending");

  const className = (id: string) => batches.find((b) => b.id === id)?.name ?? "Class";
  const classSubject = (id: string) => batches.find((b) => b.id === id)?.subject ?? "General";

  // Average across completed sessions that have a linked report.
  const recentSummaries = completedSessions.slice(0, 4).map((sess) => {
    const report = resolveReportForSession(sess, liveReports);
    const summary = report ? summariseSession(report) : null;
    return { session: sess, report, summary };
  });

  const avgValues = recentSummaries
    .map((item) => item.summary?.average)
    .filter((v): v is number => typeof v === "number");
  const overallAvg =
    avgValues.length > 0 ? avgValues.reduce((sum, v) => sum + v, 0) / avgValues.length : null;

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Your daily classroom attention monitoring workflow"
        actions={
          <>
            <Button asChild variant="outline" size="sm">
              <Link to="/my-classes">
                <Layers className="size-4" strokeWidth={1.75} aria-hidden="true" />
                My Classes
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/live-monitor">
                <ScanFace className="size-4" strokeWidth={1.75} aria-hidden="true" />
                Live Monitor
              </Link>
            </Button>
          </>
        }
      />

      <StatStrip
        stats={[
          {
            label: "Total classes",
            value: String(batches.length),
            detail: "Configured for monitoring",
          },
          {
            label: "Today's sessions",
            value: String(todaysSessions.length),
            detail: today ? formatDate(todayIso) : "Current day",
          },
          {
            label: "Active sessions",
            value: String(activeSessions.length),
            detail:
              activeSessions.length === 1
                ? "1 live monitor open"
                : `${activeSessions.length} live monitors open`,
            tone: activeSessions.length > 0 ? "success" : "neutral",
          },
          {
            label: "Pending alerts",
            value: String(pendingAlerts.length),
            detail:
              overallAvg !== null
                ? `Recent avg engagement: ${formatPercent(overallAvg)}`
                : "Needs review",
            tone: pendingAlerts.length > 0 ? "warning" : "success",
          },
        ]}
      />

      {/* Active sessions banner */}
      {activeSessions.length > 0 && (
        <SectionCard
          title="Currently active sessions"
          description="Resume live monitoring or review real-time signals"
          className="mt-4"
        >
          <ul className="divide-y">
            {activeSessions.map((sess) => (
              <li
                key={sess.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                    <span className="truncate">{className(sess.classId)}</span>
                    <StatusBadge tone="success">Active</StatusBadge>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {sess.title} · {sess.cameraLabel} · Started{" "}
                    {new Date(sess.startedAt).toLocaleTimeString([], {
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <Button asChild size="sm">
                  <Link to="/live-monitor" search={{ class: sess.classId, session: sess.id }}>
                    <Play className="size-3.5" aria-hidden="true" />
                    Open Live Monitor
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      <div className="mt-4 grid gap-4 @3xl:grid-cols-2">
        {/* Recent engagement summaries */}
        <SectionCard
          title="Recent engagement summaries"
          description="Demo baseline until Python backend connects; live browser sessions are marked Live"
          action={
            <Link
              to="/attention-analytics"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
            >
              Analytics
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          }
        >
          {recentSummaries.length === 0 ? (
            <EmptyState
              title="No sessions completed yet"
              description="Create a class and run a monitoring session to see engagement summaries."
            />
          ) : (
            <ul className="divide-y">
              {recentSummaries.map(({ session, report, summary }) => (
                <li key={session.id} className="px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 text-sm font-medium">
                        <span className="truncate">{className(session.classId)}</span>
                        <StatusBadge tone={session.dataOrigin === "live" ? "success" : "neutral"}>
                          {session.dataOrigin === "live" ? "Live" : "Demo data"}
                        </StatusBadge>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {classSubject(session.classId)} ·{" "}
                        {formatDate(session.startedAt.slice(0, 10))} ·{" "}
                        {formatDuration(sessionDurationSeconds(session, report))}
                      </p>
                    </div>
                    {summary ? (
                      <div className="flex items-center gap-2">
                        <ProgressBar
                          value={summary.average}
                          label={`${className(session.classId)} engagement`}
                          tone={attentionBand(summary.average).tone}
                          className="hidden w-20 sm:block"
                        />
                        <span className="w-10 text-right text-sm font-semibold tabular-nums">
                          {formatPercent(summary.average)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">No readings</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>

        {/* Recent alerts */}
        <SectionCard
          title="Recent alerts"
          description="Linked to specific classes and monitoring sessions"
          action={
            <Link
              to="/alerts"
              className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
            >
              View all
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          }
        >
          {alerts.length === 0 ? (
            <EmptyState
              title="No alerts recorded"
              description="Low-engagement and eye-closure alerts appear here during sessions."
            />
          ) : (
            <ul className="divide-y">
              {alerts.slice(0, 4).map((alert) => (
                <li key={alert.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                        <Bell className="size-3.5 shrink-0 text-warning" aria-hidden="true" />
                        <span className="truncate">{className(alert.classId)}</span>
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
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{alert.description}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {alert.threshold} ·{" "}
                        {new Date(alert.timestamp).toLocaleTimeString([], {
                          hour: "numeric",
                          minute: "2-digit",
                        })}{" "}
                        · {alert.dataOrigin === "demo" ? "Demo data" : "Live"}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>

      {/* Recently completed sessions */}
      <SectionCard
        title="Recently completed sessions"
        description="Open any completed session to review its full report or analytics"
        action={
          <Link
            to="/session-history"
            className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"
          >
            Session History
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
        className="mt-4"
      >
        {completedSessions.length === 0 ? (
          <EmptyState
            title="No completed sessions yet"
            description="Completed sessions appear here automatically when you end a Live Monitor session."
          />
        ) : (
          <ul className="divide-y">
            {completedSessions.slice(0, 5).map((sess) => {
              const report = resolveReportForSession(sess, liveReports);
              const summary = report ? summariseSession(report) : null;
              return (
                <li
                  key={sess.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">
                      {className(sess.classId)} — {sess.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {classSubject(sess.classId)} · {formatDate(sess.startedAt.slice(0, 10))} ·{" "}
                      {formatDuration(sessionDurationSeconds(sess, report))}
                      {summary ? ` · Avg ${formatPercent(summary.average)}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge tone={sess.dataOrigin === "live" ? "success" : "neutral"}>
                      {sess.dataOrigin === "live" ? "Live" : "Demo data"}
                    </StatusBadge>
                    {report && (
                      <Button asChild variant="outline" size="sm">
                        <Link to="/session-reports" search={{ session: report.id }}>
                          Open report
                        </Link>
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </SectionCard>
    </>
  );
}
