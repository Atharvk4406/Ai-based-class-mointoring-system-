// Alerts: review low-engagement, eye-closure, lighting, and check-in alerts linked to classes and sessions.
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";
import { StatStrip } from "@/components/common/StatStrip";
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
import type { AlertReviewStatus } from "@/data/types";
import { useBatches } from "@/lib/batch-store";
import { formatDate } from "@/lib/format";
import { pageHead } from "@/lib/page-head";
import { formatDuration } from "@/lib/session-report";
import {
  updateAlertReviewStatus,
  useMonitoringSessions,
  useSessionAlerts,
} from "@/lib/workflow-store";

export const Route = createFileRoute("/_owner/alerts")({
  validateSearch: (search: Record<string, unknown>): { session?: string } => {
    const value = search["session"];
    return typeof value === "string" ? { session: value } : {};
  },
  head: () =>
    pageHead(
      "Alerts",
      "Review classroom engagement, eye-closure, and lighting alerts linked to sessions.",
    ),
  component: AlertsPage,
});

function AlertsPage() {
  const search = Route.useSearch();
  const batches = useBatches();
  const sessions = useMonitoringSessions();
  const alerts = useSessionAlerts();

  const [statusFilter, setStatusFilter] = useState<"all" | AlertReviewStatus>("all");
  const [sessionFilter, setSessionFilter] = useState<string>(search.session ?? "all");

  const className = (id: string) => batches.find((b) => b.id === id)?.name ?? "Class";
  const sessionTitle = (id: string) => sessions.find((s) => s.id === id)?.title ?? id;

  const filtered = alerts.filter((alert) => {
    if (statusFilter !== "all" && alert.reviewStatus !== statusFilter) return false;
    if (sessionFilter !== "all" && alert.sessionId !== sessionFilter) return false;
    return true;
  });

  const pendingCount = alerts.filter((a) => a.reviewStatus === "pending").length;
  const reviewedCount = alerts.filter((a) => a.reviewStatus === "reviewed").length;
  const dismissedCount = alerts.filter((a) => a.reviewStatus === "dismissed").length;

  function setStatus(alertId: string, status: AlertReviewStatus) {
    updateAlertReviewStatus(alertId, status);
    toast.success(status === "reviewed" ? "Alert marked reviewed" : "Alert dismissed");
  }

  return (
    <>
      <PageHeader
        title="Alerts"
        description="Threshold alerts linked directly to the relevant class and session"
        actions={
          <>
            <Select
              value={statusFilter}
              onValueChange={(v) => setStatusFilter(v as "all" | AlertReviewStatus)}
            >
              <SelectTrigger aria-label="Filter by status" className="h-9 w-40 bg-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="reviewed">Reviewed</SelectItem>
                <SelectItem value="dismissed">Dismissed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sessionFilter} onValueChange={setSessionFilter}>
              <SelectTrigger aria-label="Filter by session" className="h-9 w-56 bg-card">
                <SelectValue placeholder="All sessions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All sessions</SelectItem>
                {sessions.map((s) => (
                  <SelectItem key={s.id} value={s.id}>
                    {className(s.classId)} · {s.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </>
        }
      />

      <StatStrip
        stats={[
          { label: "Total alerts", value: String(alerts.length), detail: "Demo + live sessions" },
          {
            label: "Pending review",
            value: String(pendingCount),
            detail: "Awaiting teacher check",
            tone: pendingCount > 0 ? "warning" : "success",
          },
          { label: "Reviewed", value: String(reviewedCount), detail: "Acknowledged" },
          { label: "Dismissed", value: String(dismissedCount), detail: "Closed without action" },
        ]}
      />

      <SectionCard
        title="Alert log"
        description="Demo alerts remain clearly labelled until the Python backend is connected"
        className="mt-4"
      >
        {filtered.length === 0 ? (
          <EmptyState
            title="No matching alerts"
            description="Adjust filters above or run a live monitoring session to capture real alerts."
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Alert description</TableHead>
                <TableHead className="hidden @xl:table-cell">Session</TableHead>
                <TableHead className="hidden @2xl:table-cell">Threshold</TableHead>
                <TableHead className="hidden @2xl:table-cell">Duration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Review</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell>
                    <p className="text-sm font-medium">{alert.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {className(alert.classId)} · {formatDate(alert.timestamp.slice(0, 10))}{" "}
                      {new Date(alert.timestamp).toLocaleTimeString([], {
                        hour: "numeric",
                        minute: "2-digit",
                      })}{" "}
                      · {alert.dataOrigin === "demo" ? "Demo data" : "Live"}
                    </p>
                  </TableCell>
                  <TableCell className="hidden text-xs @xl:table-cell">
                    <Link
                      to="/attention-analytics"
                      search={{ session: alert.sessionId }}
                      className="font-medium text-brand hover:underline"
                    >
                      {sessionTitle(alert.sessionId)}
                    </Link>
                  </TableCell>
                  <TableCell className="hidden text-xs tabular-nums text-muted-foreground @2xl:table-cell">
                    {alert.threshold}
                  </TableCell>
                  <TableCell className="hidden text-xs tabular-nums text-muted-foreground @2xl:table-cell">
                    {formatDuration(alert.durationSeconds)}
                  </TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1">
                      {alert.reviewStatus !== "reviewed" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 px-2 text-xs"
                          onClick={() => setStatus(alert.id, "reviewed")}
                        >
                          <Check className="size-3.5" aria-hidden="true" />
                          Review
                        </Button>
                      )}
                      {alert.reviewStatus !== "dismissed" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 px-2 text-xs text-muted-foreground"
                          onClick={() => setStatus(alert.id, "dismissed")}
                        >
                          <X className="size-3.5" aria-hidden="true" />
                          Dismiss
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </SectionCard>
    </>
  );
}
