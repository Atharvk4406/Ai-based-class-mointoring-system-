// Top bar: navigation toggle, centre name, current page title, and cloud sync state.
import { useRouterState } from "@tanstack/react-router";
import { Cloud, CloudOff } from "lucide-react";

import { SidebarTrigger } from "@/components/ui/sidebar";
import { centre } from "@/data/centre";
import { useAuthState } from "@/lib/auth-store";
import { navItems } from "./nav-items";

export function AppHeader() {
  const currentPath = useRouterState({ select: (router) => router.location.pathname });
  const currentPage = navItems.find((item) => item.to === currentPath);
  const { user, syncing, syncError } = useAuthState();
  const displayCentre = user?.centre || centre.name;

  return (
    <header className="sticky top-0 z-20 flex h-12 items-center gap-2 border-b bg-card px-3 md:px-5">
      <SidebarTrigger
        aria-label="Toggle navigation menu"
        className="size-8 shrink-0 text-muted-foreground"
      />
      <span aria-hidden="true" className="h-4 w-px shrink-0 bg-border" />
      <p className="min-w-0 flex-1 truncate pl-1 text-sm">
        <span className="hidden text-muted-foreground sm:inline">
          {displayCentre}
          <span className="px-1.5 text-muted-foreground/60">/</span>
        </span>
        <span className="font-medium">{currentPage?.title ?? displayCentre}</span>
      </p>
      {user && (
        <span
          className="inline-flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground"
          title={
            syncError
              ? syncError
              : user.emailVerified
                ? "Connected directly to Firebase Firestore (no separate API URL required)"
                : "Verify your email to enable Firebase Firestore cloud sync"
          }
        >
          {user.emailVerified ? (
            syncError ? (
              <>
                <CloudOff className="size-3.5 text-destructive" aria-hidden="true" />
                <span>Sync error</span>
              </>
            ) : (
              <>
                <Cloud className="size-3.5 text-success" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {syncing ? "Syncing…" : "Database connected"}
                </span>
                <span className="sm:hidden">{syncing ? "Syncing" : "DB live"}</span>
              </>
            )
          ) : (
            <>
              <CloudOff className="size-3.5 text-warning" aria-hidden="true" />
              <span>Local only</span>
            </>
          )}
        </span>
      )}
    </header>
  );
}
