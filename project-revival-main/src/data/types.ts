// Shared relational data shapes used across EduTrack AI.
// Relationships:
//   Batch (class) -> has many MonitoringSession / SessionReport / ConsentRecord
//   MonitoringSession -> belongs to one Batch, links to one SessionReport, has one SessionAnalytics, has many SessionAlert

export type VideoSourceType = "webcam" | "screen" | "file";

export type ClassCameraConfig = {
  batchId: string;
  sourceType: VideoSourceType;
  cameraId: string; // browser deviceId or CCTV/stream label
  cameraLabel: string;
  locationNote?: string;
};

export type Batch = {
  id: string;
  name: string;
  subject: string;
  classLevel: string;
  schedule: string; // e.g. "Mon, Wed, Fri · 7:00–8:00 AM"
  teacher: string;
  capacity: number; // seats in the class
};

// Consent collected for one class. Counts only: no student or parent names are kept.
export type ConsentRecord = {
  batchId: string;
  students: number; // students enrolled in the class
  consents: number; // signed consent forms received
  noticeSent: boolean; // the parent notice has gone out
};

// One monitored lecture. Only class-level percentages are kept: no video, no faces, no per-student record.
export type SessionReport = {
  id: string;
  batchId: string;
  date: string; // ISO date, e.g. "2026-12-21"
  startMinute: number; // minutes after midnight when the lecture started, e.g. 18:00 -> 1080
  intervalSeconds: number; // time between two readings
  attention: (number | null)[]; // class attention % per reading; null when no face was in view
  source: "historical" | "live" | "sample";
};

export type SessionAnalytics = {
  sessionId: string;
  headPoseFocusedPercent: number;
  headPoseTurnedPercent: number;
  gazeOnBoardPercent: number | null;
  gazeAwayPercent: number | null;
  eyeClosureRatePercent: number;
  drowsyEventsCount: number;
  avgFps: number;
  avgConfidencePercent: number | null; // null when unavailable from backend
  uncertainDetectionsCount: number;
  totalReadings: number;
  validReadings: number;
  dataOrigin: "live" | "demo";
};

export type AlertType =
  "sustained-low-engagement" | "eye-closure" | "lighting" | "low-confidence" | "student-check-in";

export type AlertReviewStatus = "pending" | "reviewed" | "dismissed";

export type SessionAlert = {
  id: string;
  sessionId: string;
  classId: string; // matches Batch.id
  type: AlertType;
  description: string;
  timestamp: string; // ISO timestamp
  elapsedSeconds: number;
  threshold: string;
  durationSeconds: number;
  reviewStatus: AlertReviewStatus;
  dataOrigin: "live" | "demo";
};

export type MonitoringSession = {
  id: string;
  classId: string; // matches Batch.id
  title: string;
  videoSource: VideoSourceType;
  cameraId: string;
  cameraLabel: string;
  consentConfirmed: boolean;
  privacyAcknowledged: boolean;
  status: "active" | "completed";
  startedAt: string; // ISO timestamp
  endedAt?: string; // ISO timestamp
  dataOrigin: "live" | "demo";
  reportId?: string; // links directly to SessionReport.id
};
