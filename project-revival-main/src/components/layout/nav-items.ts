// The list of pages shown in the sidebar and the mobile bottom bar.
// Organized around the daily workflow of a teacher while keeping the existing visual identity.
import {
  Activity,
  Bell,
  History,
  Layers,
  LayoutDashboard,
  LineChart,
  ScanFace,
  ShieldCheck,
} from "lucide-react";

// Sidebar headings, in the order they are shown.
export const navGroups = ["Daily Workflow", "Analysis & Review", "Governance"] as const;

// `shortTitle` is the label used in the narrow bottom bar on phones.
export const navItems = [
  {
    title: "Dashboard",
    shortTitle: "Home",
    to: "/dashboard",
    icon: LayoutDashboard,
    group: "Daily Workflow",
    mobilePrimary: true,
  },
  {
    title: "My Classes",
    shortTitle: "Classes",
    to: "/my-classes",
    icon: Layers,
    group: "Daily Workflow",
    mobilePrimary: true,
  },
  {
    title: "Live Monitor",
    shortTitle: "Monitor",
    to: "/live-monitor",
    icon: ScanFace,
    group: "Daily Workflow",
    mobilePrimary: true,
  },
  {
    title: "Attention Analytics",
    shortTitle: "Analytics",
    to: "/attention-analytics",
    icon: Activity,
    group: "Analysis & Review",
    mobilePrimary: false,
  },
  {
    title: "Alerts",
    shortTitle: "Alerts",
    to: "/alerts",
    icon: Bell,
    group: "Analysis & Review",
    mobilePrimary: true,
  },
  {
    title: "Session Reports",
    shortTitle: "Reports",
    to: "/session-reports",
    icon: LineChart,
    group: "Analysis & Review",
    mobilePrimary: false,
  },
  {
    title: "Session History",
    shortTitle: "History",
    to: "/session-history",
    icon: History,
    group: "Analysis & Review",
    mobilePrimary: false,
  },
  {
    title: "Privacy & Consent",
    shortTitle: "Privacy",
    to: "/privacy-consent",
    icon: ShieldCheck,
    group: "Governance",
    mobilePrimary: false,
  },
] as const;
