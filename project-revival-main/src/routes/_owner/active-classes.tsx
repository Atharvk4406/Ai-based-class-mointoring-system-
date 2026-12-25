// Backwards-compatible redirect from /active-classes to the new /my-classes workflow page.
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_owner/active-classes")({
  beforeLoad: () => {
    throw redirect({ to: "/my-classes" });
  },
});
