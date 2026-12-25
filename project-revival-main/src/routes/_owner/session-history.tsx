// Session History: full archive of completed sessions with class, subject, date,
// duration, average estimated engagement, report availability, and direct report links.
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { ProgressBar } from "@/components/common/ProgressBar";
import { SectionCard } from "@/components/common/SectionCard";
import { StatusBadge } from "@/components/common/StatusBadge";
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
} from "@/lib/workflow-store";

export const Route = createFileRoute("/_owner/session-history")({
  head: () =>
    pageHead(
      "Session History",
      "Browse all completed classroom monitoring sessions and open their reports.",
    ),
  component: SessionHistoryPage,
});

function SessionHistoryPage() {
  const batches = useBatches();
  const allSessions = useMonitoringSessions();
  const liveReports = useLiveSessions();
  const [classFilter, setClassFilter] = useState("all");

  const completed = allSessions.filter((s) => s.status === "completed");
  const filtered = completed.filter((s) => classFilter === "all" || s.classId === classFilter);

  const classOf = (id: string) => batches.find((b) => b.id === id);

  return (
    <>
      <PageHeader
        title="Session History"
        description={`${completed.length} completed ${completed.length === 1 ? "session" : "sessions"}`}
        actions={
          <Select value={classFilter} onValueChange={setClassFilter}>
            <SelectTrigger aria-label="Filter by class" className="h-9 w-56 bg-card">
              <SelectValue placeholder="All classes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All classes</SelectItem>
              {batches.map((b) => (
                <SelectItem key={b.id} value={b.id}>
                  {b.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        }
      />

      <SectionCard
        title="Completed sessions"
        description="Demo baseline sessions are labelled Demo data until replaced by live monitoring or backend records"
      >
        {filtered.length === 0 ? (
          <EmptyState
            title="No completed sessions"
            description="Complete a Live Monitor session from My Classes to see it archived here."
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Class & session</TableHead>
                <TableHead className="hidden @xl:table-cell">Subject</TableHead>
                <TableHead className="hidden @xl:table-cell">Date</TableHead>
                <TableHead className="hidden @2xl:table-cell">Duration</TableHead>
                <TableHead>Avg engagement</TableHead>
                <TableHead className="hidden @2xl:table-cell">Report</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((sess) => {
                const batch = classOf(sess.classId);
                const report = resolveReportForSession(sess, liveReports);
                const summary = report ? summariseSession(report) : null;
                return (
                  <TableRow key={sess.id}>
                    <TableCell>
                      <p className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                        <span>{batch?.name ?? "Class"}</span>
                        <StatusBadge tone={sess.dataOrigin === "live" ? "success" : "neutral"}>
                          {sess.dataOrigin === "live" ? "Live" : "Demo data"}
                        </StatusBadge>
                      </p>
                      <p className="text-xs text-muted-foreground">{sess.title}</p>
                    </TableCell>
                    <TableCell className="hidden text-xs text-muted-foreground @xl:table-cell">
                      {batch?.subject ?? "—"}
                    </TableCell>
                    <TableCell className="hidden text-xs tabular-nums text-muted-foreground @xl:table-cell">
                      {formatDate(sess.startedAt.slice(0, 10))}
                    </TableCell>
                    <TableCell className="hidden text-xs tabular-nums text-muted-foreground @2xl:table-cell">
                      {formatDuration(sessionDurationSeconds(sess, report))}
                    </TableCell>
                    <TableCell>
                      {summary ? (
                        <div className="flex items-center gap-2">
                          <ProgressBar
                            value={summary.average}
                            label={`${batch?.name ?? "Class"} engagement`}
                            tone={attentionBand(summary.average).tone}
                            className="hidden w-16 sm:block"
                          />
                          <span className="text-xs font-medium tabular-nums">
                            {formatPercent(summary.average)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">No readings</span>
                      )}
                    </TableCell>
                    <TableCell className="hidden @2xl:table-cell">
                      <StatusBadge tone={report ? "success" : "neutral"}>
                        {report ? "Available" : "Pending"}
                      </StatusBadge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-1">
                        {report ? (
                          <Button asChild size="sm" variant="outline">
                            <Link to="/session-reports" search={{ session: report.id }}>
                              Open report
                            </Link>
                          </Button>
                        ) : (
                          <Button asChild size="sm" variant="ghost">
                            <Link to="/attention-analytics" search={{ session: sess.id }}>
                              Analytics
                            </Link>
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </SectionCard>
    </>
  );
}
