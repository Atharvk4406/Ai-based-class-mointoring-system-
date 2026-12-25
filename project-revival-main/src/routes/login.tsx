// Real authentication page: Sign In, Create Account, Password Reset, and Continue with Google.
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { LineChart, Loader2, ScanFace, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  sendPasswordReset,
  signInWithEmail,
  signInWithGoogle,
  signUpWithEmail,
  useAuthState,
} from "@/lib/auth-store";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/login")({
  head: () => pageHead("Sign In", "Sign in or create your EduTrack AI account."),
  component: LoginPage,
});

const highlights = [
  { icon: ScanFace, text: "Real on-device classroom camera & angle analysis" },
  { icon: LineChart, text: "Synced session reports with dips, peaks & PDF export" },
  { icon: ShieldCheck, text: "Consent-first privacy with DPDP safeguard controls" },
];

function GoogleIcon() {
  return (
    <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const { user, authReady } = useAuthState();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [busy, setBusy] = useState<"email" | "google" | "reset" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [resetEmail, setResetEmail] = useState("");
  const [showReset, setShowReset] = useState(false);

  useEffect(() => {
    if (authReady && user) {
      void navigate({ to: "/dashboard", replace: true });
    }
  }, [authReady, user, navigate]);

  async function handleGoogle() {
    setError(null);
    setBusy("google");
    try {
      await signInWithGoogle();
      void navigate({ to: "/dashboard", replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Google sign-in failed.");
    } finally {
      setBusy(null);
    }
  }

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy("email");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    try {
      await signInWithEmail(email, password);
      void navigate({ to: "/dashboard", replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to sign in.");
    } finally {
      setBusy(null);
    }
  }

  async function handleSignUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const centre = String(form.get("centre") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const confirmPassword = String(form.get("confirmPassword") ?? "");

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setBusy("email");
    try {
      await signUpWithEmail(name, centre, email, password);
      toast.success("Account created", {
        description: "We sent a verification link to your email to enable cloud database sync.",
      });
      void navigate({ to: "/active-classes", replace: true });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not create account.");
    } finally {
      setBusy(null);
    }
  }

  async function handlePasswordReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy("reset");
    try {
      await sendPasswordReset(resetEmail);
      toast.success("Reset link sent", {
        description: `Check ${resetEmail.trim()} for instructions to reset your password.`,
      });
      setShowReset(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not send reset email.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-sidebar p-12 text-sidebar-foreground lg:flex">
        <Logo className="text-sidebar-accent-foreground" />
        <div>
          <p className="label-caps [--label-color:var(--highlight)]">EduTrack AI</p>
          <h1 className="mt-3 max-w-md text-3xl font-semibold leading-tight text-sidebar-accent-foreground">
            Classroom attention insight, backed by real privacy controls.
          </h1>
          <ul className="mt-8 grid max-w-md divide-y divide-sidebar-border border-y border-sidebar-border text-sm">
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 py-3">
                <Icon className="size-4 shrink-0 text-highlight" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs opacity-70">
          AI feedback is an instructional aid, never a disciplinary score. Camera frames stay in
          browser memory only.
        </p>
      </aside>

      <main className="flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-lg border bg-card p-6 sm:p-8">
          <Logo className="lg:hidden" />
          <div className="mt-6 lg:mt-0">
            <h1 className="text-2xl font-semibold tracking-tight">
              {showReset
                ? "Reset your password"
                : mode === "signin"
                  ? "Sign in to EduTrack AI"
                  : "Create your account"}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {showReset
                ? "Enter your email address and we will send a password reset link."
                : mode === "signin"
                  ? "Access your classes, live monitor, and synced session reports."
                  : "Set up your coaching centre workspace in seconds."}
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </p>
          )}

          {showReset ? (
            <form onSubmit={(e) => void handlePasswordReset(e)} className="mt-5 grid gap-4">
              <div className="grid gap-1.5">
                <Label htmlFor="reset-email">Email address</Label>
                <Input
                  id="reset-email"
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <Button type="submit" disabled={busy !== null}>
                {busy === "reset" && <Loader2 className="size-4 animate-spin" />}
                Send reset link
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setShowReset(false);
                  setError(null);
                }}
              >
                Back to sign in
              </Button>
            </form>
          ) : (
            <>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="mt-5 w-full gap-2"
                disabled={busy !== null}
                onClick={() => void handleGoogle()}
              >
                {busy === "google" ? <Loader2 className="size-4 animate-spin" /> : <GoogleIcon />}
                Continue with Google
              </Button>

              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-border" />
                <span className="text-xs uppercase tracking-wider text-muted-foreground">or</span>
                <span className="h-px flex-1 bg-border" />
              </div>

              <Tabs
                value={mode}
                onValueChange={(value) => {
                  setMode(value === "signup" ? "signup" : "signin");
                  setError(null);
                }}
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="signin">Sign in</TabsTrigger>
                  <TabsTrigger value="signup">Create account</TabsTrigger>
                </TabsList>

                <TabsContent value="signin" className="mt-4">
                  <form onSubmit={(e) => void handleSignIn(e)} className="grid gap-3.5">
                    <div className="grid gap-1.5">
                      <Label htmlFor="signin-email">Email</Label>
                      <Input
                        id="signin-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="signin-password">Password</Label>
                        <button
                          type="button"
                          className="text-xs font-medium text-brand hover:underline"
                          onClick={() => {
                            setShowReset(true);
                            setError(null);
                          }}
                        >
                          Forgot password?
                        </button>
                      </div>
                      <Input
                        id="signin-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        placeholder="Enter your password"
                      />
                    </div>
                    <Button type="submit" size="lg" className="mt-1" disabled={busy !== null}>
                      {busy === "email" && <Loader2 className="size-4 animate-spin" />}
                      Sign in
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="signup" className="mt-4">
                  <form onSubmit={(e) => void handleSignUp(e)} className="grid gap-3">
                    <div className="grid gap-1.5">
                      <Label htmlFor="signup-name">Full name</Label>
                      <Input
                        id="signup-name"
                        name="name"
                        autoComplete="name"
                        required
                        placeholder="Meera Joshi"
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="signup-centre">Coaching centre / school name</Label>
                      <Input
                        id="signup-centre"
                        name="centre"
                        required
                        placeholder="Saraswati Coaching Classes"
                      />
                    </div>
                    <div className="grid gap-1.5">
                      <Label htmlFor="signup-email">Email</Label>
                      <Input
                        id="signup-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="grid gap-1.5 sm:grid-cols-2">
                      <div className="grid gap-1.5">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input
                          id="signup-password"
                          name="password"
                          type="password"
                          autoComplete="new-password"
                          minLength={6}
                          required
                          placeholder="Min 6 chars"
                        />
                      </div>
                      <div className="grid gap-1.5">
                        <Label htmlFor="signup-confirm">Confirm password</Label>
                        <Input
                          id="signup-confirm"
                          name="confirmPassword"
                          type="password"
                          autoComplete="new-password"
                          minLength={6}
                          required
                          placeholder="Repeat password"
                        />
                      </div>
                    </div>
                    <Button type="submit" size="lg" className="mt-1" disabled={busy !== null}>
                      {busy === "email" && <Loader2 className="size-4 animate-spin" />}
                      Create account
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
