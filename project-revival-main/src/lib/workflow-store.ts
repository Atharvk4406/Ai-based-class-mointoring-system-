// Unified workflow store linking Classes -> Camera Configs -> Monitoring Sessions -> Analytics -> Alerts.
// Persists locally in browser storage; Firestore continues syncing core classes, consents, and SessionReports.
import { useSyncExternalStore } from "react";

import { demoAlerts, demoAnalytics, demoCameraConfigs, demoSessions } from "@/data/demo-workflow";
import { sampleSessions } from "@/data/sessions";
import type {
  AlertReviewStatus,
  ClassCameraConfig,
  MonitoringSession,
  SessionAlert,
  SessionAnalytics,
  SessionReport,
  VideoSourceType,
} from "@/data/types";
import { load, save } from "./local-store";

const CAMERA_KEY = "edutrack.workflow.cameras";
const SESSIONS_KEY = "edutrack.workflow.sessions";
const ANALYTICS_KEY = "edutrack.workflow.analytics";
const ALERTS_KEY = "edutrack.workflow.alerts";

type WorkflowState = {
  cameras: ClassCameraConfig[];
  sessions: MonitoringSession[];
  analytics: SessionAnalytics[];
  alerts: SessionAlert[];
};

const EMPTY_STATE: WorkflowState = {
  cameras: demoCameraConfigs,
  sessions: demoSessions,
  analytics: demoAnalytics,
  alerts: demoAlerts,
};

let state: WorkflowState = {
  cameras: load<ClassCameraConfig[]>(CAMERA_KEY, demoCameraConfigs),
  sessions: load<MonitoringSession[]>(SESSIONS_KEY, demoSessions),
  analytics: load<SessionAnalytics[]>(ANALYTICS_KEY, demoAnalytics),
  alerts: load<SessionAlert[]>(ALERTS_KEY, demoAlerts),
};

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function saveCameras(next: ClassCameraConfig[]) {
  state = { ...state, cameras: next };
  save(CAMERA_KEY, next);
  notify();
}

function saveSessions(next: MonitoringSession[]) {
  state = { ...state, sessions: next };
  save(SESSIONS_KEY, next);
  notify();
}

function saveAnalytics(next: SessionAnalytics[]) {
  state = { ...state, analytics: next };
  save(ANALYTICS_KEY, next);
  notify();
}

function saveAlerts(next: SessionAlert[]) {
  state = { ...state, alerts: next };
  save(ALERTS_KEY, next);
  notify();
}

// --- Camera configuration ---

export function getClassCameraConfig(batchId: string): ClassCameraConfig | undefined {
  return state.cameras.find((c) => c.batchId === batchId);
}

export function saveClassCameraConfig(config: ClassCameraConfig): void {
  const exists = state.cameras.some((c) => c.batchId === config.batchId);
  const next = exists
    ? state.cameras.map((c) => (c.batchId === config.batchId ? config : c))
    : [...state.cameras, config];
  saveCameras(next);
}

export function removeClassCameraConfig(batchId: string): void {
  saveCameras(state.cameras.filter((c) => c.batchId !== batchId));
}

// --- Monitoring sessions ---

export function getMonitoringSession(sessionId: string): MonitoringSession | undefined {
  return state.sessions.find((s) => s.id === sessionId);
}

export function findActiveSessionForCamera(
  cameraId: string,
  videoSource: VideoSourceType,
  excludeSessionId?: string,
): MonitoringSession | undefined {
  if (videoSource !== "webcam" || !cameraId) return undefined;
  return state.sessions.find(
    (s) =>
      s.status === "active" &&
      s.videoSource === "webcam" &&
      s.cameraId === cameraId &&
      s.id !== excludeSessionId,
  );
}

export function startMonitoringSession(input: {
  classId: string;
  title: string;
  videoSource: VideoSourceType;
  cameraId: string;
  cameraLabel: string;
  consentConfirmed: boolean;
  privacyAcknowledged: boolean;
}): { session?: MonitoringSession; conflict?: MonitoringSession } {
  const conflict = findActiveSessionForCamera(input.cameraId, input.videoSource);
  if (conflict) {
    return { conflict };
  }

  const session: MonitoringSession = {
    id: `sess-${Date.now()}`,
    classId: input.classId,
    title: input.title.trim() || "Classroom session",
    videoSource: input.videoSource,
    cameraId: input.cameraId || "default",
    cameraLabel: input.cameraLabel || "Default camera",
    consentConfirmed: input.consentConfirmed,
    privacyAcknowledged: input.privacyAcknowledged,
    status: "active",
    startedAt: new Date().toISOString(),
    dataOrigin: "live",
  };
  saveSessions([session, ...state.sessions]);
  return { session };
}

export function completeMonitoringSession(
  sessionId: string,
  options?: {
    reportId?: string;
    analytics?: SessionAnalytics;
  },
): MonitoringSession | undefined {
  const target = state.sessions.find((s) => s.id === sessionId);
  if (!target) return undefined;

  const updated: MonitoringSession = {
    ...target,
    status: "completed",
    endedAt: new Date().toISOString(),
    ...(options?.reportId ? { reportId: options.reportId } : {}),
  };

  saveSessions(state.sessions.map((s) => (s.id === sessionId ? updated : s)));
  if (options?.analytics) {
    saveSessionAnalytics(options.analytics);
  }
  return updated;
}

export function saveSessionAnalytics(record: SessionAnalytics): void {
  const exists = state.analytics.some((a) => a.sessionId === record.sessionId);
  const next = exists
    ? state.analytics.map((a) => (a.sessionId === record.sessionId ? record : a))
    : [record, ...state.analytics];
  saveAnalytics(next);
}

export function getAnalyticsBySession(sessionId: string): SessionAnalytics | undefined {
  return state.analytics.find((a) => a.sessionId === sessionId);
}

// --- Alerts ---

export function addSessionAlert(alert: Omit<SessionAlert, "id">): SessionAlert {
  const created: SessionAlert = {
    ...alert,
    id: `al-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
  };
  saveAlerts([created, ...state.alerts]);
  return created;
}

export function updateAlertReviewStatus(alertId: string, reviewStatus: AlertReviewStatus): void {
  saveAlerts(state.alerts.map((a) => (a.id === alertId ? { ...a, reviewStatus } : a)));
}

export function deleteSessionCascade(sessionId: string): void {
  saveSessions(state.sessions.filter((s) => s.id !== sessionId));
  saveAnalytics(state.analytics.filter((a) => a.sessionId !== sessionId));
  saveAlerts(state.alerts.filter((a) => a.sessionId !== sessionId));
}

// --- Helpers to resolve reports across live + sample records ---

export function resolveReportForSession(
  session: MonitoringSession | undefined,
  liveReports: SessionReport[],
): SessionReport | undefined {
  const allReports = [...liveReports, ...sampleSessions];
  if (!session) return undefined;
  if (session.reportId) {
    const match = allReports.find((r) => r.id === session.reportId);
    if (match) return match;
  }
  return allReports.find((r) => r.id === session.id);
}

export function sessionDurationSeconds(session: MonitoringSession, report?: SessionReport): number {
  if (session.endedAt) {
    const diff = Math.round(
      (new Date(session.endedAt).getTime() - new Date(session.startedAt).getTime()) / 1000,
    );
    if (diff > 0) return diff;
  }
  if (report) {
    return report.attention.length * report.intervalSeconds;
  }
  if (session.status === "active") {
    return Math.max(0, Math.round((Date.now() - new Date(session.startedAt).getTime()) / 1000));
  }
  return 0;
}

// --- React hooks ---

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useWorkflowState(): WorkflowState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => EMPTY_STATE,
  );
}

export function useClassCameraConfigs(): ClassCameraConfig[] {
  return useSyncExternalStore(
    subscribe,
    () => state.cameras,
    () => EMPTY_STATE.cameras,
  );
}

export function useMonitoringSessions(): MonitoringSession[] {
  return useSyncExternalStore(
    subscribe,
    () => state.sessions,
    () => EMPTY_STATE.sessions,
  );
}

export function useActiveSessions(): MonitoringSession[] {
  const sessions = useMonitoringSessions();
  return sessions.filter((s) => s.status === "active");
}

export function useSessionAnalyticsList(): SessionAnalytics[] {
  return useSyncExternalStore(
    subscribe,
    () => state.analytics,
    () => EMPTY_STATE.analytics,
  );
}

export function useSessionAlerts(): SessionAlert[] {
  return useSyncExternalStore(
    subscribe,
    () => state.alerts,
    () => EMPTY_STATE.alerts,
  );
}
