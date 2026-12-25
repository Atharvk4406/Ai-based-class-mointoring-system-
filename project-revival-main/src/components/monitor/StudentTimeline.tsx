// Table under the camera: each student in view by anonymous number, live status, head angle,
// optional persistent low-attention check-in flag, and session attention share.
import { AlertTriangle } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { ProgressBar } from "@/components/common/ProgressBar";
import { SectionCard } from "@/components/common/SectionCard";
import { StatusBadge } from "@/components/common/StatusBadge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ATTENTION_RULES, statusLabels, statusTones } from "@/lib/attention";
import { formatPercent } from "@/lib/format";
import type { MonitorSnapshot } from "./use-attention-monitor";

type StudentTimelineProps = {
  snapshot: MonitorSnapshot;
  aggregateOnly: boolean;
};

export function StudentTimeline({ snapshot, aggregateOnly }: StudentTimelineProps) {
  const live = snapshot.phase === "live";

  if (aggregateOnly) {
    return (
      <SectionCard title="Anonymized student timeline" description="Class-only mode">
        <EmptyState
          title="Per-student tracking is off"
          description="Only class-level figures are shown. Turn student numbers back on in Privacy & Consent."
        />
      </SectionCard>
    );
  }

  return (
    <SectionCard
      title="Anonymized student timeline"
      description={`Numbers follow positions only (no facial recognition). Check-in flag appears after ${ATTENTION_RULES.studentLowAlertAfterSeconds}s of continuous distraction or drowsiness.`}
    >
      {snapshot.students.length === 0 ? (
        <EmptyState
          title={live ? "No faces in view" : "Nothing to show yet"}
          description={
            live
              ? "Check that the camera or video frames show faces clearly and the room is lit."
              : "Students appear here once a live webcam, meeting tab, or video file is running."
          }
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Live status</TableHead>
              <TableHead className="hidden @xl:table-cell">Head angle (Yaw / Pitch)</TableHead>
              <TableHead className="text-right">Session attention</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {snapshot.students.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium tabular-nums">
                  <div className="flex flex-wrap items-center gap-2">
                    <span>{student.label}</span>
                    {student.persistentLow && (
                      <StatusBadge tone="warning" className="gap-1">
                        <AlertTriangle className="size-3 text-warning" aria-hidden="true" />
                        Check-in ({student.lowSeconds}s)
                      </StatusBadge>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge tone={statusTones[student.status]}>
                    {statusLabels[student.status]}
                  </StatusBadge>
                </TableCell>
                <TableCell className="hidden text-xs tabular-nums text-muted-foreground @xl:table-cell">
                  {student.yaw}° / {student.pitch}°
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    <ProgressBar
                      value={student.sessionPercent}
                      label={`${student.label} session attention`}
                      className="hidden w-24 @xl:block"
                    />
                    <span className="w-10 text-right tabular-nums">
                      {formatPercent(student.sessionPercent)}
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </SectionCard>
  );
}
