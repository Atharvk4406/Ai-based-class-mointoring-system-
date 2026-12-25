// Privacy & Consent: the control center for the monitor's safeguards. Readiness score, the
// switches that drive the Live Monitor, consent per class, and what is held in memory.
import { createFileRoute } from "@tanstack/react-router";

import { PageHeader } from "@/components/common/PageHeader";
import { SectionCard } from "@/components/common/SectionCard";
import { AuditLogButton } from "@/components/privacy/AuditLogButton";
import { ConsentTracker } from "@/components/privacy/ConsentTracker";
import { PurgeMemoryButton } from "@/components/privacy/PurgeMemoryButton";
import { ReadinessBanner } from "@/components/privacy/ReadinessBanner";
import { SafeguardControls } from "@/components/privacy/SafeguardControls";
import { TelemetryBar } from "@/components/privacy/TelemetryBar";
import { ATTENTION_RULES } from "@/lib/attention";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/_owner/privacy-consent")({
  head: () =>
    pageHead(
      "Privacy & Consent",
      "Control the classroom attention monitor's privacy safeguards, track consent per class and download the audit log.",
    ),
  component: PrivacyConsentPage,
});

const rules = [
  {
    signal: "Head pose",
    rule: `Focused when the head is within ${ATTENTION_RULES.maxYawDegrees}° left/right and ${ATTENTION_RULES.maxPitchDegrees}° up/down of the camera.`,
  },
  {
    signal: "Eye gaze",
    rule: "Looking at board when the eyes point towards the camera, which should sit beside the board.",
  },
  {
    signal: "Drowsiness",
    rule: `Eyes closed for more than ${ATTENTION_RULES.drowsyAfterSeconds} seconds, so a blink does not count.`,
  },
  {
    signal: "Teaching aid prompt",
    rule: `Shown when class attention stays under ${ATTENTION_RULES.lowAttentionBelowPercent}% for ${ATTENTION_RULES.lowAttentionAfterSeconds} seconds.`,
  },
  {
    signal: "Persistent check-in flag",
    rule: `Soft anonymous flag in the timeline when one position stays distracted or drowsy continuously for ${ATTENTION_RULES.studentLowAlertAfterSeconds} seconds (hidden in class-only mode).`,
  },
];

const safeguardsPolicy = [
  {
    topic: "Visual cues ≠ cognitive attention",
    detail:
      "A student looking at the board may still be thinking about something else, and note-takers may look down. Treat scores as classroom pacing feedback, never ground truth.",
  },
  {
    topic: "Lighting, angle & occlusion",
    detail:
      "Dim lighting, strong backlighting, side camera angles, masks, or glasses reduce detection accuracy. Use Angle Calibration and the live lighting check before teaching.",
  },
  {
    topic: "Bias & fairness",
    detail:
      "Face and gaze models can vary across skin tones, glasses, and lighting conditions. Test with diverse seating and lighting before relying on readings in any pilot.",
  },
  {
    topic: "Teaching aid, not surveillance",
    detail:
      "No facial recognition, no identity or attendance matching, and no emotion scoring. Raw video is processed in browser memory only and never uploaded or stored (DPDP Act minimization).",
  },
];

function PrivacyConsentPage() {
  return (
    <>
      <PageHeader
        title="Privacy & Consent"
        description="Control center for classroom privacy safeguards and consent"
        actions={
          <>
            <AuditLogButton />
            <PurgeMemoryButton />
          </>
        }
      />

      <ReadinessBanner />

      <div className="mt-4">
        <SafeguardControls />
      </div>

      <div className="mt-4">
        <ConsentTracker />
      </div>

      <SectionCard title="How attention is judged" className="mt-4">
        <dl className="divide-y text-sm">
          {rules.map((item) => (
            <div
              key={item.signal}
              className="grid gap-1 px-4 py-2.5 @xl:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <dt className="font-medium">{item.signal}</dt>
              <dd className="text-muted-foreground">{item.rule}</dd>
            </div>
          ))}
        </dl>
      </SectionCard>

      <SectionCard title="Accuracy, fairness & teaching-aid policy" className="mt-4">
        <dl className="divide-y text-sm">
          {safeguardsPolicy.map((item) => (
            <div
              key={item.topic}
              className="grid gap-1 px-4 py-2.5 @xl:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <dt className="font-medium">{item.topic}</dt>
              <dd className="text-muted-foreground">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </SectionCard>

      <div className="mt-4">
        <TelemetryBar />
      </div>
    </>
  );
}
