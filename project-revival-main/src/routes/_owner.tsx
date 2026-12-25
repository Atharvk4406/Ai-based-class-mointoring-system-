// Layout shared by every page the owner sees after signing in.
// Gates routes on real Firebase Auth state and shows email verification / sync banners.
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { Loader2, MailWarning, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { AppHeader } from "@/components/layout/AppHeader";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Button } from "@/components/ui/button";
import { SidebarProvider } from "@/components/ui/sidebar";
import {
  refreshAuthUser,
  resendVerificationEmail,
  retryCloudSync,
  useAuthState,
} from "@/lib/auth-store";

export const Route = createFileRoute("/_owner")({
  component: OwnerLayout,
});

function OwnerLayout() {
  const navigate = useNavigate();
  const { user, authReady, syncError } = useAuthState();
  const [resending, setResending] = useState(false);
  const [checking, setChecking] = useState(false);
  const [retryingSync, setRetryingSync] = useState(false);

  useEffect(() => {
    if (authReady && !user) {
      void navigate({ to: "/login", replace: true });
    }
  }, [authReady, user, navigate]);

  if (!authReady && !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2
          className="size-5 animate-spin text-muted-foreground"
          aria-label="Loading workspace"
        />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  async function handleResend() {
    setResending(true);
    try {
      await resendVerificationEmail();
      toast.success("Verification email sent", { description: `Check ${user?.email}.` });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not resend email.");
    } finally {
      setResending(false);
    }
  }

  async function handleRefreshVerification() {
    setChecking(true);
    try {
      const verified = await refreshAuthUser();
      if (verified) {
        toast.success("Email verified! Cloud database sync is now active.");
      } else {
        toast.info("Email not verified yet. Open the link in your inbox and try again.");
      }
    } finally {
      setChecking(false);
    }
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <AppHeader />
          <main className="flex-1 px-4 pb-24 pt-4 md:px-5 md:pb-10 md:pt-5">
            <div className="@container mx-auto w-full max-w-7xl">
              {!user.emailVerified && (
                <div
                  role="status"
                  className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-l-4 border-l-warning bg-card px-3 py-2.5 text-sm"
                >
                  <div className="flex items-start gap-2">
                    <MailWarning
                      className="mt-0.5 size-4 shrink-0 text-warning"
                      aria-hidden="true"
                    />
                    <p>
                      <span className="font-medium">
                        Verify your email to enable database sync.
                      </span>{" "}
                      Until then, changes stay saved in this browser.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={resending}
                      onClick={() => void handleResend()}
                    >
                      {resending ? "Sending…" : "Resend link"}
                    </Button>
                    <Button
                      size="sm"
                      disabled={checking}
                      onClick={() => void handleRefreshVerification()}
                    >
                      <RefreshCw className={`size-3.5 ${checking ? "animate-spin" : ""}`} />I
                      verified
                    </Button>
                  </div>
                </div>
              )}

              {syncError && (
                <div
                  role="alert"
                  className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-md border border-l-4 border-l-destructive bg-card px-3 py-2 text-sm"
                >
                  <span className="text-destructive">{syncError}</span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={retryingSync}
                    onClick={() => {
                      setRetryingSync(true);
                      void retryCloudSync()
                        .then((ok) => {
                          if (ok) toast.success("Database connection restored");
                        })
                        .finally(() => setRetryingSync(false));
                    }}
                  >
                    <RefreshCw className={`size-3.5 ${retryingSync ? "animate-spin" : ""}`} />
                    {retryingSync ? "Retrying…" : "Retry sync"}
                  </Button>
                </div>
              )}

              <Outlet />
            </div>
          </main>
        </div>
        <MobileBottomNav />
      </div>
    </SidebarProvider>
  );
}
