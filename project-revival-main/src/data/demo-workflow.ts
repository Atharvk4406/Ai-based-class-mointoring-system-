// Clearly labelled demo workflow records linked by consistent IDs to sampleBatches and sampleSessions.
// Real browser MediaPipe measurements replace these once the teacher runs a live session or connects a backend.
import type { ClassCameraConfig, MonitoringSession, SessionAlert, SessionAnalytics } from "./types";
import { sampleSessions } from "./sessions";

export const demoCameraConfigs: ClassCameraConfig[] = [
  {
    batchId: "b1",
    sourceType: "webcam",
    cameraId: "cam-room-101",
    cameraLabel: "Room 101 · Front Board Camera",
    locationNote: "Mounted beside whiteboard",
  },
  {
    batchId: "b2",
    sourceType: "webcam",
    cameraId: "cam-room-204",
    cameraLabel: "Room 204 · Lecture Hall Camera",
    locationNote: "Ceiling bracket above projector",
  },
  {
    batchId: "b3",
    sourceType: "webcam",
    cameraId: "cam-lab-02",
    cameraLabel: "Science Lab 2 · Bench View",
    locationNote: "Side wall angle — calibrate before start",
  },
  {
    batchId: "b4",
    sourceType: "screen",
    cameraId: "tab-online-meet",
    cameraLabel: "Online Meeting Tab (Demo)",
    locationNote: "Shared browser tab for hybrid lectures",
  },
];

function isoAt(date: string, startMinute: number, addSeconds = 0): string {
  const [y = 2026, m = 12, d = 21] = date.split("-").map(Number);
  const dt = new Date(y, m - 1, d, 0, startMinute, addSeconds);
  return dt.toISOString();
}

export const demoSessions: MonitoringSession[] = sampleSessions.map((rep, idx) => {
  const titles = [
    "Force & Motion — Guided Practice",
    "Partnership Accounts — Revision",
    "Quadratic Equations — Board Prep",
    "Electrostatics — Problem Solving",
  ];
  const cam = demoCameraConfigs.find((c) => c.batchId === rep.batchId);
  const durationSeconds = rep.attention.length * rep.intervalSeconds;
  return {
    id: rep.id,
    classId: rep.batchId,
    title: titles[idx] ?? `Lecture Session ${idx + 1}`,
    videoSource: cam?.sourceType ?? "webcam",
    cameraId: cam?.cameraId ?? "default",
    cameraLabel: cam?.cameraLabel ?? "Default camera",
    consentConfirmed: true,
    privacyAcknowledged: true,
    status: "completed",
    startedAt: isoAt(rep.date, rep.startMinute),
    endedAt: isoAt(rep.date, rep.startMinute, durationSeconds),
    dataOrigin: "demo",
    reportId: rep.id,
  };
});

// Illustrative demo analytics derived for display until real Python/edge backend telemetry connects.
export const demoAnalytics: SessionAnalytics[] = sampleSessions.map((rep) => {
  const valid = rep.attention.filter((v): v is number => v !== null);
  const avg = valid.length === 0 ? 0 : valid.reduce((a, b) => a + b, 0) / valid.length;
  const focused = Math.round(Math.min(100, Math.max(0, avg + 4)));
  const gazeOn = Math.round(Math.min(100, Math.max(0, avg - 2)));
  return {
    sessionId: rep.id,
    headPoseFocusedPercent: focused,
    headPoseTurnedPercent: Math.max(0, 100 - focused),
    gazeOnBoardPercent: gazeOn,
    gazeAwayPercent: Math.max(0, 100 - gazeOn),
    eyeClosureRatePercent: avg < 72 ? 6.4 : 3.2,
    drowsyEventsCount: avg < 72 ? 4 : 1,
    avgFps: 14,
    avgConfidencePercent: null, // Explicitly unavailable until backend reports model confidence
    uncertainDetectionsCount: rep.attention.filter((v) => v === null).length,
    totalReadings: rep.attention.length,
    validReadings: valid.length,
    dataOrigin: "demo",
  };
});

export const demoAlerts: SessionAlert[] = [
  {
    id: "al-demo-1",
    sessionId: "s1",
    classId: "b3",
    type: "sustained-low-engagement",
    description: "Aggregate visual engagement stayed below 60% during numericals segment.",
    timestamp: isoAt("2026-12-21", 18 * 60, 33 * 60),
    elapsedSeconds: 33 * 60,
    threshold: "< 60% for 20s",
    durationSeconds: 360,
    reviewStatus: "pending",
    dataOrigin: "demo",
  },
  {
    id: "al-demo-2",
    sessionId: "s1",
    classId: "b3",
    type: "sustained-low-engagement",
    description: "Second engagement dip observed near end of lecture.",
    timestamp: isoAt("2026-12-21", 18 * 60, 69 * 60),
    elapsedSeconds: 69 * 60,
    threshold: "< 60% for 20s",
    durationSeconds: 540,
    reviewStatus: "reviewed",
    dataOrigin: "demo",
  },
  {
    id: "al-demo-3",
    sessionId: "s4",
    classId: "b2",
    type: "eye-closure",
    description: "Elevated drowsiness/eye-closure cues detected across multiple frames.",
    timestamp: isoAt("2026-12-19", 17 * 60, 24 * 60),
    elapsedSeconds: 24 * 60,
    threshold: "Eyes closed > 1.5s",
    durationSeconds: 180,
    reviewStatus: "pending",
    dataOrigin: "demo",
  },
  {
    id: "al-demo-4",
    sessionId: "s4",
    classId: "b2",
    type: "sustained-low-engagement",
    description: "Class attention estimate dropped below threshold during derivation.",
    timestamp: isoAt("2026-12-19", 17 * 60, 21 * 60),
    elapsedSeconds: 21 * 60,
    threshold: "< 60% for 20s",
    durationSeconds: 540,
    reviewStatus: "dismissed",
    dataOrigin: "demo",
  },
];
