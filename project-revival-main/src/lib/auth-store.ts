// Real Firebase Authentication store supporting Google Sign-In, Email/Password login, and account creation.
import { useSyncExternalStore } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as fbSignOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";

import { getFirebaseAuth, googleProvider, testConnection } from "./firebase";
import { ensureUserProfile, loadWorkspace } from "./firebase-workspace";
import { load, save } from "./local-store";

export type User = {
  uid: string;
  name: string;
  email: string;
  role: string;
  centre: string;
  emailVerified: boolean;
  photoUrl?: string;
};

type AuthSnapshot = {
  user: User | null;
  authReady: boolean;
  syncing: boolean;
  syncError: string | null;
};

const KEY = "edutrack.auth";
const SERVER_SNAPSHOT: AuthSnapshot = {
  user: null,
  authReady: false,
  syncing: false,
  syncError: null,
};

let snapshot: AuthSnapshot = {
  user: load<User | null>(KEY, null),
  authReady: false,
  syncing: false,
  syncError: null,
};
let initialized = false;
const listeners = new Set<() => void>();
const workspaceCallbacks: {
  onHydrate?: (data: Awaited<ReturnType<typeof loadWorkspace>>) => void;
  onReset?: () => void;
} = {};

function notify() {
  listeners.forEach((listener) => listener());
}

function setSnapshot(patch: Partial<AuthSnapshot>) {
  snapshot = { ...snapshot, ...patch };
  if ("user" in patch) {
    save(KEY, snapshot.user);
  }
  notify();
}

export function registerWorkspaceSyncHandlers(handlers: {
  onHydrate: (data: Awaited<ReturnType<typeof loadWorkspace>>) => void;
  onReset: () => void;
}): void {
  workspaceCallbacks.onHydrate = handlers.onHydrate;
  workspaceCallbacks.onReset = handlers.onReset;
}

function toAppUser(fbUser: FirebaseUser, centre?: string, nameOverride?: string): User {
  return {
    uid: fbUser.uid,
    name: nameOverride || fbUser.displayName || fbUser.email?.split("@")[0] || "Owner",
    email: fbUser.email || "",
    role: "Owner",
    centre: centre || "Saraswati Coaching Classes",
    emailVerified: fbUser.emailVerified,
    ...(fbUser.photoURL ? { photoUrl: fbUser.photoURL } : {}),
  };
}

export async function syncWorkspaceFromCloud(
  fbUser: FirebaseUser,
  overrides?: { name?: string; centre?: string },
): Promise<void> {
  if (!fbUser.emailVerified) {
    setSnapshot({
      user: toAppUser(fbUser, overrides?.centre, overrides?.name),
      authReady: true,
      syncing: false,
      syncError: null,
    });
    return;
  }

  setSnapshot({ syncing: true, syncError: null });
  try {
    const profile = await ensureUserProfile(fbUser, overrides);
    const data = await loadWorkspace(fbUser.uid);
    workspaceCallbacks.onHydrate?.(data);
    setSnapshot({
      user: toAppUser(fbUser, profile.centre, profile.name),
      authReady: true,
      syncing: false,
      syncError: null,
    });
  } catch (error) {
    console.error("Failed to sync workspace from Firestore:", error);
    setSnapshot({
      user: toAppUser(fbUser, overrides?.centre, overrides?.name),
      authReady: true,
      syncing: false,
      syncError: "Cloud sync could not finish. Working with local cache until reconnected.",
    });
  }
}

export function initFirebaseAuth(): void {
  if (typeof window === "undefined" || initialized) return;
  initialized = true;
  void testConnection();
  const auth = getFirebaseAuth();
  onAuthStateChanged(auth, (fbUser) => {
    if (!fbUser) {
      workspaceCallbacks.onReset?.();
      setSnapshot({ user: null, authReady: true, syncing: false, syncError: null });
      return;
    }
    setSnapshot({ user: toAppUser(fbUser), authReady: true });
    void syncWorkspaceFromCloud(fbUser);
  });
}

function friendlyAuthError(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";
  switch (code) {
    case "auth/popup-closed-by-user":
      return "Google sign-in popup was closed before finishing.";
    case "auth/popup-blocked":
      return "Popup was blocked by the browser. Allow popups for this site and try again.";
    case "auth/operation-not-allowed":
      return "Email/Password sign-in is not enabled yet in Firebase Console. Use Continue with Google, or enable Email/Password under Authentication → Sign-in method.";
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Incorrect email or password.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Switch to Sign in instead.";
    case "auth/weak-password":
      return "Password must be at least 6 characters long.";
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error while contacting authentication servers.";
    default:
      return error instanceof Error ? error.message : "Authentication failed. Please try again.";
  }
}

export async function signInWithGoogle(): Promise<User> {
  try {
    const auth = getFirebaseAuth();
    const result = await signInWithPopup(auth, googleProvider);
    await syncWorkspaceFromCloud(result.user);
    return snapshot.user ?? toAppUser(result.user);
  } catch (error) {
    throw new Error(friendlyAuthError(error));
  }
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  try {
    const auth = getFirebaseAuth();
    const result = await signInWithEmailAndPassword(auth, email.trim(), password);
    await syncWorkspaceFromCloud(result.user);
    return snapshot.user ?? toAppUser(result.user);
  } catch (error) {
    throw new Error(friendlyAuthError(error));
  }
}

export async function signUpWithEmail(
  name: string,
  centre: string,
  email: string,
  password: string,
): Promise<User> {
  try {
    const auth = getFirebaseAuth();
    const result = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const displayName = name.trim() || email.split("@")[0] || "Owner";
    await updateProfile(result.user, { displayName });
    try {
      await sendEmailVerification(result.user);
    } catch {
      // Verification email dispatch may be rate-limited; user can resend from banner.
    }
    const appUser = toAppUser(
      result.user,
      centre.trim() || "Saraswati Coaching Classes",
      displayName,
    );
    setSnapshot({ user: appUser, authReady: true, syncing: false, syncError: null });
    return appUser;
  } catch (error) {
    throw new Error(friendlyAuthError(error));
  }
}

export async function resendVerificationEmail(): Promise<void> {
  const fbUser = getFirebaseAuth().currentUser;
  if (!fbUser) throw new Error("You are not signed in.");
  try {
    await sendEmailVerification(fbUser);
  } catch (error) {
    throw new Error(friendlyAuthError(error));
  }
}

export async function refreshAuthUser(): Promise<boolean> {
  const fbUser = getFirebaseAuth().currentUser;
  if (!fbUser) return false;
  await reload(fbUser);
  if (fbUser.emailVerified) {
    await syncWorkspaceFromCloud(fbUser, {
      ...(snapshot.user?.name ? { name: snapshot.user.name } : {}),
      ...(snapshot.user?.centre ? { centre: snapshot.user.centre } : {}),
    });
  } else {
    setSnapshot({ user: toAppUser(fbUser, snapshot.user?.centre, snapshot.user?.name) });
  }
  return fbUser.emailVerified;
}

export async function retryCloudSync(): Promise<boolean> {
  const fbUser = getFirebaseAuth().currentUser;
  if (!fbUser) return false;
  await reload(fbUser);
  if (!fbUser.emailVerified) {
    setSnapshot({
      user: toAppUser(fbUser, snapshot.user?.centre, snapshot.user?.name),
      syncing: false,
      syncError: null,
    });
    return false;
  }
  await syncWorkspaceFromCloud(fbUser, {
    ...(snapshot.user?.name ? { name: snapshot.user.name } : {}),
    ...(snapshot.user?.centre ? { centre: snapshot.user.centre } : {}),
  });
  return snapshot.syncError === null;
}

export async function sendPasswordReset(email: string): Promise<void> {
  try {
    await sendPasswordResetEmail(getFirebaseAuth(), email.trim());
  } catch (error) {
    throw new Error(friendlyAuthError(error));
  }
}

export async function signOut(): Promise<void> {
  const auth = getFirebaseAuth();
  await fbSignOut(auth);
  workspaceCallbacks.onReset?.();
  setSnapshot({ user: null, authReady: true, syncing: false, syncError: null });
}

export function currentUser(): User | null {
  return snapshot.user;
}

export function isVerifiedUser(): boolean {
  return Boolean(snapshot.user?.uid && snapshot.user?.emailVerified);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useAuth(): User | null {
  return useSyncExternalStore(
    subscribe,
    () => snapshot.user,
    () => SERVER_SNAPSHOT.user,
  );
}

export function useAuthState(): AuthSnapshot {
  return useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => SERVER_SNAPSHOT,
  );
}
