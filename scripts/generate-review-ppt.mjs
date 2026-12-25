// Generates a polished 16:9 First Review PowerPoint presentation showcasing EduTrack AI
// and its full end-to-end architecture, privacy framework, workflow, and live UI.
import PptxGenJS from "pptxgenjs";
import fs from "node:fs";
import path from "node:path";

const pptx = new PptxGenJS();
pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
pptx.author = "Atharv Kudtarkar";
pptx.company = "EduTrack AI";
pptx.subject = "First Project Review — AI-Based Classroom Attention Monitoring System";
pptx.title = "EduTrack AI — First Review Presentation";

const C = {
  navy: "0F172A",
  slateDark: "1E293B",
  ivory: "FAF9F6",
  white: "FFFFFF",
  border: "E2E8F0",
  borderDark: "CBD5E1",
  gold: "F59E0B",
  goldSoft: "FEF3C7",
  green: "15803D",
  greenSoft: "DCFCE7",
  amber: "D97706",
  amberSoft: "FEF3C7",
  red: "DC2626",
  redSoft: "FEE2E2",
  blue: "1D4ED8",
  blueSoft: "DBEAFE",
  ink: "0F172A",
  muted: "475569",
  subtle: "64748B",
  light: "94A3B8",
  bgSoft: "F1F5F9",
};

const FONT = "Calibri";
const TOTAL_SLIDES = 14;
const SCREENSHOT = path.resolve("public/assets/aistudio/image_41ca385d.png");
const OUTPUT = path.resolve("project-revival-main/public/EduTrack_AI_Review1_Presentation.pptx");

function addFooter(slide, num, dark = false) {
  const lineColor = dark ? "334155" : C.border;
  const textColor = dark ? C.light : C.subtle;
  slide.addShape(pptx.ShapeType.line, {
    x: 0.55,
    y: 7.05,
    w: 12.23,
    h: 0,
    line: { color: lineColor, width: 0.75 },
  });
  slide.addText("EduTrack AI  ·  AI-Based Classroom Attention Monitoring System  ·  First Review", {
    x: 0.55,
    y: 7.1,
    w: 9.5,
    h: 0.28,
    fontFace: FONT,
    fontSize: 9,
    color: textColor,
  });
  slide.addText(`${num} / ${TOTAL_SLIDES}`, {
    x: 11.2,
    y: 7.1,
    w: 1.58,
    h: 0.28,
    fontFace: FONT,
    fontSize: 9,
    color: textColor,
    align: "right",
    bold: true,
  });
}

function addHeader(slide, eyebrow, title, subtitle) {
  slide.background = { color: C.ivory };
  // Top thin navy bar
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: C.navy },
    line: { type: "none" },
  });
  slide.addText(eyebrow.toUpperCase(), {
    x: 0.55,
    y: 0.28,
    w: 8,
    h: 0.26,
    fontFace: FONT,
    fontSize: 10,
    bold: true,
    color: C.amber,
    charSpacing: 1.4,
  });
  slide.addText(title, {
    x: 0.55,
    y: 0.52,
    w: 12.2,
    h: 0.48,
    fontFace: FONT,
    fontSize: 24,
    bold: true,
    color: C.navy,
  });
  if (subtitle) {
    slide.addText(subtitle, {
      x: 0.55,
      y: 0.99,
      w: 12.2,
      h: 0.3,
      fontFace: FONT,
      fontSize: 12,
      color: C.muted,
    });
  }
}

function card(slide, x, y, w, h, fill = C.white, border = C.border, accentColor = null) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: fill },
    line: { color: border, width: 1 },
  });
  if (accentColor) {
    slide.addShape(pptx.ShapeType.rect, {
      x,
      y,
      w,
      h: 0.06,
      fill: { color: accentColor },
      line: { type: "none" },
    });
  }
}

function pill(slide, x, y, w, h, text, bg, fg) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.12,
    fill: { color: bg },
    line: { type: "none" },
  });
  slide.addText(text, {
    x,
    y,
    w,
    h,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: fg,
    align: "center",
    valign: "middle",
  });
}

function arrowRight(slide, x, y, w = 0.35, color = C.subtle) {
  slide.addShape(pptx.ShapeType.rightArrow, {
    x,
    y,
    w,
    h: 0.22,
    fill: { color },
    line: { type: "none" },
  });
}

function arrowDown(slide, x, y, h = 0.28, color = C.subtle) {
  slide.addShape(pptx.ShapeType.downArrow, {
    x,
    y,
    w: 0.22,
    h,
    fill: { color },
    line: { type: "none" },
  });
}

// =============================================================================
// SLIDE 1 — COVER SLIDE
// =============================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.navy };

  // Subtle decorative geometry on right
  s.addShape(pptx.ShapeType.rect, {
    x: 9.85,
    y: 0,
    w: 3.483,
    h: 7.5,
    fill: { color: "131F38" },
    line: { type: "none" },
  });
  s.addShape(pptx.ShapeType.rect, {
    x: 9.85,
    y: 0,
    w: 0.06,
    h: 7.5,
    fill: { color: C.gold },
    line: { type: "none" },
  });

  // Brand mark
  s.addShape(pptx.ShapeType.roundRect, {
    x: 0.75,
    y: 1.05,
    w: 0.56,
    h: 0.56,
    rectRadius: 0.08,
    fill: { color: C.gold },
    line: { type: "none" },
  });
  s.addText("E✓", {
    x: 0.75,
    y: 1.05,
    w: 0.56,
    h: 0.56,
    fontFace: FONT,
    fontSize: 18,
    bold: true,
    color: C.navy,
    align: "center",
    valign: "middle",
  });
  s.addText("EduTrack AI", {
    x: 1.48,
    y: 1.12,
    w: 4.5,
    h: 0.42,
    fontFace: FONT,
    fontSize: 22,
    bold: true,
    color: C.white,
  });

  pill(s, 0.75, 2.08, 2.55, 0.34, "FIRST PROJECT REVIEW", C.slateDark, C.gold);

  s.addText("AI-Based Classroom\nAttention Monitoring System", {
    x: 0.75,
    y: 2.58,
    w: 8.6,
    h: 1.75,
    fontFace: FONT,
    fontSize: 40,
    bold: true,
    color: C.white,
    lineSpacingMultiple: 1.08,
  });

  s.addText(
    "A privacy-first, on-device computer vision system that helps teachers gauge aggregate classroom engagement in real time — without cloud video storage or expensive hardware.",
    {
      x: 0.75,
      y: 4.42,
      w: 8.2,
      h: 0.85,
      fontFace: FONT,
      fontSize: 15,
      color: "CBD5E1",
      lineSpacingMultiple: 1.25,
    },
  );

  // Meta badges bottom left
  s.addText(
    "Presenter:  Atharv Kudtarkar  |  Saraswati Coaching Classes Pilot\nStack:  React 19 · Vite 8 · TanStack Start · MediaPipe 1.5 · Firebase Auth & Firestore",
    {
      x: 0.75,
      y: 5.85,
      w: 8.6,
      h: 0.72,
      fontFace: FONT,
      fontSize: 12,
      color: C.light,
      lineSpacingMultiple: 1.45,
    },
  );

  // Right column key highlights
  const stats = [
    ["10–15 FPS", "On-device CPU processing"],
    ["0 Bytes", "Raw video stored or uploaded"],
    ["DPDP Ready", "Consent-first privacy design"],
    ["8 Modules", "Connected teacher workflow"],
  ];
  stats.forEach(([num, label], i) => {
    const yy = 1.55 + i * 1.2;
    s.addShape(pptx.ShapeType.roundRect, {
      x: 10.35,
      y: yy,
      w: 2.45,
      h: 0.92,
      rectRadius: 0.08,
      fill: { color: C.slateDark },
      line: { color: "334155", width: 1 },
    });
    s.addText(num, {
      x: 10.55,
      y: yy + 0.14,
      w: 2.05,
      h: 0.36,
      fontFace: FONT,
      fontSize: 19,
      bold: true,
      color: C.gold,
    });
    s.addText(label, {
      x: 10.55,
      y: yy + 0.52,
      w: 2.05,
      h: 0.28,
      fontFace: FONT,
      fontSize: 10.5,
      color: "E2E8F0",
    });
  });

  addFooter(s, 1, true);
}

// =============================================================================
// SLIDE 2 — BACKGROUND & PROBLEM STATEMENT
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "01 · Context",
    "Background & Problem Statement",
    "Why teachers need lightweight, real-time, privacy-safe engagement insight during lectures",
  );

  // Left: Background card
  card(s, 0.55, 1.52, 5.95, 2.55, C.white, C.border, C.navy);
  s.addText("Background", {
    x: 0.85,
    y: 1.72,
    w: 5.3,
    h: 0.34,
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: C.navy,
  });
  s.addText(
    "In physical coaching classrooms and online lectures, teachers lack an objective, scalable way to detect when attention drops due to fatigue, distraction, or pacing.\n\nDisengagement is typically discovered too late — through poor quiz grades or end-of-term feedback — when intervention can no longer save the lesson.",
    {
      x: 0.85,
      y: 2.15,
      w: 5.35,
      h: 1.75,
      fontFace: FONT,
      fontSize: 13,
      color: C.muted,
      lineSpacingMultiple: 1.3,
    },
  );

  // Right: Problem card
  card(s, 6.82, 1.52, 5.95, 2.55, C.white, C.border, C.red);
  s.addText("Core Problem", {
    x: 7.12,
    y: 1.72,
    w: 5.3,
    h: 0.34,
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: C.navy,
  });
  s.addText(
    "No lightweight, deployable classroom system currently provides:\n\n• Real-time, data-driven insight into class attentiveness\n• Live low-attention nudges as dips happen\n• Post-class timestamped engagement reports\n• Zero dependency on expensive GPUs or paid cloud AI",
    {
      x: 7.12,
      y: 2.15,
      w: 5.35,
      h: 1.75,
      fontFace: FONT,
      fontSize: 12.5,
      color: C.muted,
      lineSpacingMultiple: 1.32,
    },
  );

  // Bottom 3 pain-point pillars
  const pillars = [
    [
      "Delayed Intervention",
      "Teachers cannot notice gradual attention drops across 15–40 students while writing on the board.",
      C.amber,
    ],
    [
      "Hardware & Cost Barrier",
      "Proprietary classroom camera appliances and cloud GPU inference are too expensive for coaching centres.",
      C.blue,
    ],
    [
      "Privacy & Misuse Risk",
      "Uploading continuous student video raises severe DPDP Act, parental consent, and surveillance concerns.",
      C.green,
    ],
  ];
  pillars.forEach(([title, desc, col], i) => {
    const xx = 0.55 + i * 4.18;
    card(s, xx, 4.42, 3.86, 2.18, C.white, C.border, col);
    s.addText(`0${i + 1}`, {
      x: xx + 0.25,
      y: 4.62,
      w: 0.8,
      h: 0.32,
      fontFace: FONT,
      fontSize: 12,
      bold: true,
      color: col,
    });
    s.addText(title, {
      x: xx + 0.25,
      y: 4.95,
      w: 3.36,
      h: 0.34,
      fontFace: FONT,
      fontSize: 15,
      bold: true,
      color: C.navy,
    });
    s.addText(desc, {
      x: xx + 0.25,
      y: 5.36,
      w: 3.36,
      h: 1.05,
      fontFace: FONT,
      fontSize: 12,
      color: C.muted,
      lineSpacingMultiple: 1.28,
    });
  });

  addFooter(s, 2);
}

// =============================================================================
// SLIDE 3 — OBJECTIVES & SCOPE
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "02 · Objectives & Scope",
    "Project Objectives & Version 1 Boundaries",
    "Clear engineering targets aligned with the problem statement and ethical classroom guidelines",
  );

  // Left: 5 Core Objectives
  card(s, 0.55, 1.52, 6.4, 5.15, C.white, C.border, C.navy);
  s.addText("5 Core Objectives", {
    x: 0.85,
    y: 1.72,
    w: 5.8,
    h: 0.36,
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: C.navy,
  });

  const objectives = [
    ["1", "Multi-Source Video Capture", "Live webcam, online meeting tab share (Zoom/Meet/Teams), or local CCTV/lecture video files."],
    ["2", "Anonymous Face Detection & Tracking", "Detect up to 20 faces per frame and track seat positions without facial recognition."],
    ["3", "Visual Attention Cue Analysis", "Compute head pose (yaw/pitch), eye gaze offset, and eye closure (>1.5s drowsiness rule)."],
    ["4", "Live Dashboard & Session Reports", "Aggregate class attention %, display live alerts, and generate timestamped CSV/PDF reports."],
    ["5", "Privacy-Safe Intervention Flags", "Optional soft anonymous check-in flag after 15s of sustained distraction/drowsiness."],
  ];
  objectives.forEach(([num, head, desc], i) => {
    const yy = 2.25 + i * 0.84;
    s.addShape(pptx.ShapeType.ellipse, {
      x: 0.85,
      y: yy + 0.04,
      w: 0.38,
      h: 0.38,
      fill: { color: C.navy },
      line: { type: "none" },
    });
    s.addText(num, {
      x: 0.85,
      y: yy + 0.04,
      w: 0.38,
      h: 0.38,
      fontFace: FONT,
      fontSize: 11,
      bold: true,
      color: C.gold,
      align: "center",
      valign: "middle",
    });
    s.addText(head, {
      x: 1.38,
      y: yy - 0.02,
      w: 5.3,
      h: 0.28,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: C.navy,
    });
    s.addText(desc, {
      x: 1.38,
      y: yy + 0.25,
      w: 5.3,
      h: 0.45,
      fontFace: FONT,
      fontSize: 11,
      color: C.muted,
    });
  });

  // Right top: In Scope
  card(s, 7.25, 1.52, 5.52, 2.48, C.white, C.border, C.green);
  pill(s, 7.52, 1.72, 1.35, 0.28, "IN SCOPE (v1)", C.greenSoft, C.green);
  s.addText(
    "• Real-time on-device face detection & position tracking\n• Head-pose (yaw/pitch) & eye-gaze estimation\n• Eye-closure drowsiness & lighting quality checks\n• Teacher workflow: Classes → Session → Monitor → Report\n• DPDP Act safeguards, consent tracking & audit exports\n• CSV & PDF session reports with manual baseline check",
    {
      x: 7.52,
      y: 2.12,
      w: 5.0,
      h: 1.72,
      fontFace: FONT,
      fontSize: 11.5,
      color: C.ink,
      lineSpacingMultiple: 1.28,
    },
  );

  // Right bottom: Out of Scope
  card(s, 7.25, 4.22, 5.52, 2.45, C.white, C.border, C.red);
  pill(s, 7.52, 4.42, 1.65, 0.28, "OUT OF SCOPE (v1)", C.redSoft, C.red);
  s.addText(
    "• Facial recognition for identity or attendance marking\n• Student fee collection or grading/disciplinary scoring\n• Emotion or sentiment classification\n• Academic performance correlation modeling\n• Audio/microphone-based engagement analysis\n• Cloud storage of raw video frames or face embeddings",
    {
      x: 7.52,
      y: 4.82,
      w: 5.0,
      h: 1.68,
      fontFace: FONT,
      fontSize: 11.5,
      color: C.ink,
      lineSpacingMultiple: 1.28,
    },
  );

  addFooter(s, 3);
}

// =============================================================================
// SLIDE 4 — FULL SYSTEM ARCHITECTURE DIAGRAM (STAR SLIDE!)
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "03 · System Architecture",
    "Full End-to-End Architecture Overview",
    "Edge-first processing keeps raw video inside the browser while syncing only anonymized metadata to Firebase",
  );

  // Layer 1: Input Sources
  card(s, 0.48, 1.55, 2.15, 3.85, C.white, C.borderDark, C.blue);
  s.addText("1. VIDEO INPUTS", {
    x: 0.58,
    y: 1.7,
    w: 1.95,
    h: 0.26,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.blue,
    align: "center",
  });
  const inputs = [
    ["Live Webcam", "getUserMedia()"],
    ["Online Meeting Tab", "getDisplayMedia()"],
    ["Video File (CCTV)", ".mp4 / .webm / .mov"],
  ];
  inputs.forEach(([t, sub], i) => {
    const yy = 2.15 + i * 0.98;
    card(s, 0.65, yy, 1.81, 0.78, C.bgSoft, C.border);
    s.addText(t, {
      x: 0.72,
      y: yy + 0.14,
      w: 1.67,
      h: 0.26,
      fontFace: FONT,
      fontSize: 10.5,
      bold: true,
      color: C.navy,
      align: "center",
    });
    s.addText(sub, {
      x: 0.72,
      y: yy + 0.42,
      w: 1.67,
      h: 0.22,
      fontFace: FONT,
      fontSize: 9,
      color: C.subtle,
      align: "center",
    });
  });

  arrowRight(s, 2.68, 3.35, 0.28, C.blue);

  // Layer 2: On-Device Vision Engine (Zero video leaves RAM!)
  card(s, 3.01, 1.55, 3.18, 3.85, "F0FDF4", C.green, C.green);
  s.addText("2. ON-DEVICE CV ENGINE (RAM ONLY)", {
    x: 3.11,
    y: 1.7,
    w: 2.98,
    h: 0.26,
    fontFace: FONT,
    fontSize: 9.2,
    bold: true,
    color: C.green,
    align: "center",
  });
  const cvBoxes = [
    ["MediaPipe Face Landmarker", "Local face_landmarker.task · ≤20 faces"],
    ["Cue & Angle Extraction", "Yaw / Pitch · Gaze · Blink · Lighting"],
    ["Anonymous Position Tracker", "Temp IDs (#01, #02) · No recognition"],
    ["Attention Rules & Blur Mask", "Full / face blur drawn to canvas"],
  ];
  cvBoxes.forEach(([t, sub], i) => {
    const yy = 2.08 + i * 0.79;
    card(s, 3.18, yy, 2.84, 0.66, C.white, "BBF7D0");
    s.addText(t, {
      x: 3.26,
      y: yy + 0.09,
      w: 2.68,
      h: 0.24,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.navy,
      align: "center",
    });
    s.addText(sub, {
      x: 3.26,
      y: yy + 0.34,
      w: 2.68,
      h: 0.22,
      fontFace: FONT,
      fontSize: 8.5,
      color: C.muted,
      align: "center",
    });
  });

  arrowRight(s, 6.24, 3.35, 0.28, C.green);

  // Layer 3: Application Workflow State
  card(s, 6.57, 1.55, 2.95, 3.85, C.white, C.borderDark, C.amber);
  s.addText("3. REACT WORKFLOW STORES", {
    x: 6.67,
    y: 1.7,
    w: 2.75,
    h: 0.26,
    fontFace: FONT,
    fontSize: 9.2,
    bold: true,
    color: C.amber,
    align: "center",
  });
  const stores = [
    ["Batch & Camera Config", "classId · cameraId · source"],
    ["Session Lifecycle Store", "Active / Completed · Lock check"],
    ["Analytics & Alert Engine", "FPS · Eye closure · Dip alerts"],
    ["Privacy & Consent Store", "DPDP score · Audit trail"],
  ];
  stores.forEach(([t, sub], i) => {
    const yy = 2.08 + i * 0.79;
    card(s, 6.74, yy, 2.61, 0.66, C.bgSoft, C.border);
    s.addText(t, {
      x: 6.82,
      y: yy + 0.09,
      w: 2.45,
      h: 0.24,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.navy,
      align: "center",
    });
    s.addText(sub, {
      x: 6.82,
      y: yy + 0.34,
      w: 2.45,
      h: 0.22,
      fontFace: FONT,
      fontSize: 8.5,
      color: C.muted,
      align: "center",
    });
  });

  arrowRight(s, 9.57, 3.35, 0.28, C.navy);

  // Layer 4: Cloud Backend (Firebase) & Outputs
  card(s, 9.9, 1.55, 2.95, 3.85, "EFF6FF", C.blue, C.navy);
  s.addText("4. CLOUD & TEACHER UI", {
    x: 10.0,
    y: 1.7,
    w: 2.75,
    h: 0.26,
    fontFace: FONT,
    fontSize: 9.2,
    bold: true,
    color: C.navy,
    align: "center",
  });
  const cloud = [
    ["Firebase Authentication", "Google OAuth · Email/Pass"],
    ["Cloud Firestore DB", "Hardened owner security rules"],
    ["Live Dashboard & Analytics", "Recharts · Gauges · Alerts"],
    ["Exportable Reports", "CSV readings · PDF summary"],
  ];
  cloud.forEach(([t, sub], i) => {
    const yy = 2.08 + i * 0.79;
    card(s, 10.07, yy, 2.61, 0.66, C.white, "BFDBFE");
    s.addText(t, {
      x: 10.15,
      y: yy + 0.09,
      w: 2.45,
      h: 0.24,
      fontFace: FONT,
      fontSize: 10,
      bold: true,
      color: C.navy,
      align: "center",
    });
    s.addText(sub, {
      x: 10.15,
      y: yy + 0.34,
      w: 2.45,
      h: 0.22,
      fontFace: FONT,
      fontSize: 8.5,
      color: C.muted,
      align: "center",
    });
  });

  // Bottom Data Boundary Security Strip
  card(s, 0.48, 5.65, 12.37, 1.12, C.navy, C.navy);
  s.addText("PRIVACY & DATA BOUNDARY GUARANTEE", {
    x: 0.78,
    y: 5.8,
    w: 4.5,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    bold: true,
    color: C.gold,
    charSpacing: 1.1,
  });
  s.addText(
    "Raw video frames stay strictly inside browser RAM (Layer 2) and are discarded every frame (~70ms). Only aggregated class-level percentages, session metadata, consent counts, and audit logs cross to Cloud Firestore (Layer 4). No face embeddings, snapshots, or student names ever leave the teacher's device.",
    {
      x: 0.78,
      y: 6.08,
      w: 8.75,
      h: 0.56,
      fontFace: FONT,
      fontSize: 10.5,
      color: "E2E8F0",
      lineSpacingMultiple: 1.2,
    },
  );
  pill(s, 9.85, 6.0, 2.7, 0.42, "v2 Ready: Python / FastAPI Hook", C.slateDark, C.gold);

  addFooter(s, 4);
}

// =============================================================================
// SLIDE 5 — COMPUTER VISION & SCORING PIPELINE
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "04 · AI / CV Pipeline",
    "On-Device Computer Vision & Attention Scoring Pipeline",
    "Frame-by-frame processing capped at 10–15 FPS on standard CPU hardware using MediaPipe Face Landmarker",
  );

  // Horizontal 5-step pipeline
  const steps = [
    ["Step 1", "Frame Capture", "Hidden <video> element\nwith metadata wait &\nfallback constraints", C.blue],
    ["Step 2", "Face Landmarks", "MediaPipe 1.5 (CPU)\n478 landmarks + blendshapes\nUp to 20 faces/frame", C.navy],
    ["Step 3", "Signal Extraction", "4x4 matrix → Yaw/Pitch\nEye blendshapes → Gaze\n& Blink closure score", C.amber],
    ["Step 4", "Calibration & Rules", "Subtract baseline angle\nClassify: Attentive /\nDistracted / Drowsy", C.green],
    ["Step 5", "Canvas & Aggregation", "Draw blur + status boxes\n1s/5s buckets → Class %\n& alert checks", C.navy],
  ];
  steps.forEach(([num, title, desc, col], i) => {
    const xx = 0.55 + i * 2.52;
    card(s, xx, 1.65, 2.22, 1.85, C.white, C.border, col);
    s.addText(num.toUpperCase(), {
      x: xx + 0.15,
      y: 1.82,
      w: 1.92,
      h: 0.22,
      fontFace: FONT,
      fontSize: 9,
      bold: true,
      color: col,
    });
    s.addText(title, {
      x: xx + 0.15,
      y: 2.08,
      w: 1.92,
      h: 0.34,
      fontFace: FONT,
      fontSize: 13,
      bold: true,
      color: C.navy,
    });
    s.addText(desc, {
      x: xx + 0.15,
      y: 2.48,
      w: 1.92,
      h: 0.85,
      fontFace: FONT,
      fontSize: 10,
      color: C.muted,
      lineSpacingMultiple: 1.25,
    });
    if (i < 4) arrowRight(s, xx + 2.24, 2.48, 0.26, C.subtle);
  });

  // Threshold table
  card(s, 0.55, 3.82, 7.65, 2.9, C.white, C.border, C.navy);
  s.addText("Configured Attention Scoring Thresholds", {
    x: 0.82,
    y: 4.0,
    w: 7,
    h: 0.32,
    fontFace: FONT,
    fontSize: 14,
    bold: true,
    color: C.navy,
  });

  const rows = [
    [
      { text: "Signal / Rule", options: { bold: true, color: C.white, fill: { color: C.navy } } },
      { text: "Threshold", options: { bold: true, color: C.white, fill: { color: C.navy } } },
      { text: "Classification / Action", options: { bold: true, color: C.white, fill: { color: C.navy } } },
    ],
    ["Head Pose (Yaw / Pitch)", "|Yaw| ≤ 25° & |Pitch| ≤ 20°", "Focused toward board / screen"],
    ["Eye Gaze Offset", "≤ 0.60 (incl. look-down 0.85×)", "Looking at board vs Away"],
    ["Eye Closure / Drowsiness", "Closure > 0.55 for ≥ 1.5s", "Drowsy (ignores normal blinks)"],
    ["Class Low-Attention Alert", "< 60% for ≥ 20 seconds", "Teaching-aid prompt + alert log"],
    ["Anonymous Check-in Flag", "Non-attentive ≥ 15 seconds", "Soft warning badge in timeline"],
  ];
  s.addTable(rows, {
    x: 0.8,
    y: 4.42,
    w: 7.15,
    h: 2.05,
    fontFace: FONT,
    fontSize: 10.5,
    color: C.ink,
    border: { pt: 0.75, color: C.border },
    fill: { color: C.white },
    valign: "middle",
    colW: [2.4, 2.25, 2.5],
  });

  // Right: Smart Robustness features
  card(s, 8.48, 3.82, 4.3, 2.9, C.white, C.border, C.green);
  s.addText("Built-In Robustness", {
    x: 8.75,
    y: 4.0,
    w: 3.7,
    h: 0.32,
    fontFace: FONT,
    fontSize: 14,
    bold: true,
    color: C.navy,
  });
  s.addText(
    "• Local Model First\nBundled face_landmarker.task (3.6 MB) eliminates slow CDN failures.\n\n• Camera Angle Calibration\nZeroes out side-mounted or high webcam yaw/pitch offsets in one click.\n\n• Live Lighting Probe\nSamples frame luminance every 1s to flag dim or backlit classrooms.\n\n• Monotonic Timestamps\nPrevents MediaPipe frame crashes.",
    {
      x: 8.75,
      y: 4.42,
      w: 3.76,
      h: 2.18,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.muted,
      lineSpacingMultiple: 1.18,
    },
  );

  addFooter(s, 5);
}

// =============================================================================
// SLIDE 6 — RELATIONAL DATA MODEL & SCHEMA
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "05 · Data Architecture",
    "Unified Relational Data Model",
    "Every page shares consistent IDs — zero duplicated state across Dashboard, Classes, Monitor, Analytics, Alerts, and Reports",
  );

  // Class (Batch)
  card(s, 0.65, 2.05, 2.85, 2.0, C.white, C.navy, C.navy);
  s.addText("Class (Batch)", { x: 0.85, y: 2.22, w: 2.45, h: 0.28, fontFace: FONT, fontSize: 13, bold: true, color: C.navy });
  s.addText("PK  id\n     name, subject\n     classLevel, schedule\n     teacher, capacity", {
    x: 0.85, y: 2.58, w: 2.45, h: 1.3, fontFace: FONT, fontSize: 10.5, color: C.muted, lineSpacingMultiple: 1.35,
  });

  // CameraConfig (below Class)
  arrowDown(s, 1.96, 4.1, 0.35, C.subtle);
  card(s, 0.65, 4.5, 2.85, 1.85, C.bgSoft, C.borderDark, C.blue);
  s.addText("ClassCameraConfig", { x: 0.85, y: 4.66, w: 2.45, h: 0.28, fontFace: FONT, fontSize: 12, bold: true, color: C.navy });
  s.addText("FK  batchId → Batch.id\n     sourceType\n     cameraId, cameraLabel\n     locationNote", {
    x: 0.85, y: 5.02, w: 2.45, h: 1.15, fontFace: FONT, fontSize: 10, color: C.muted, lineSpacingMultiple: 1.35,
  });

  // Arrow Class -> MonitoringSession
  arrowRight(s, 3.6, 2.95, 0.6, C.navy);
  s.addText("1 : N", { x: 3.62, y: 2.68, w: 0.55, h: 0.22, fontFace: FONT, fontSize: 9, bold: true, color: C.navy, align: "center" });

  // MonitoringSession (center hub)
  card(s, 4.3, 1.8, 3.35, 2.55, "EFF6FF", C.blue, C.blue);
  s.addText("MonitoringSession", { x: 4.52, y: 1.98, w: 2.9, h: 0.3, fontFace: FONT, fontSize: 14, bold: true, color: C.navy });
  s.addText(
    "PK  id\nFK  classId → Batch.id\nFK  reportId → SessionReport.id\n     title, videoSource, cameraId\n     consentConfirmed\n     status: active | completed\n     dataOrigin: live | demo",
    {
      x: 4.52, y: 2.34, w: 2.9, h: 1.85, fontFace: FONT, fontSize: 10.5, color: C.ink, lineSpacingMultiple: 1.3,
    },
  );

  // ConsentRecord (below Session)
  card(s, 4.3, 4.7, 3.35, 1.65, "F0FDF4", C.green, C.green);
  s.addText("ConsentRecord (DPDP)", { x: 4.52, y: 4.86, w: 2.9, h: 0.28, fontFace: FONT, fontSize: 12, bold: true, color: C.navy });
  s.addText("FK  batchId → Batch.id\n     students (count only)\n     consents (signed count)\n     noticeSent: boolean", {
    x: 4.52, y: 5.2, w: 2.9, h: 1.05, fontFace: FONT, fontSize: 10, color: C.muted, lineSpacingMultiple: 1.32,
  });

  // Arrows Session -> Analytics, Report, Alerts
  arrowRight(s, 7.75, 2.25, 0.55, C.green);
  s.addText("1 : 1", { x: 7.75, y: 2.0, w: 0.55, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true, color: C.green, align: "center" });

  arrowRight(s, 7.75, 3.7, 0.55, C.amber);
  s.addText("1 : N", { x: 7.75, y: 3.45, w: 0.55, h: 0.2, fontFace: FONT, fontSize: 8.5, bold: true, color: C.amber, align: "center" });

  // SessionAnalytics
  card(s, 8.4, 1.55, 4.35, 1.62, C.white, C.borderDark, C.green);
  s.addText("SessionAnalytics  (1:1)", { x: 8.62, y: 1.7, w: 3.9, h: 0.26, fontFace: FONT, fontSize: 12, bold: true, color: C.navy });
  s.addText("FK  sessionId  ·  headPoseFocused% / Turned%\n     gazeOnBoard% / Away%  ·  eyeClosureRate%\n     drowsyEvents · avgFps · uncertainDetections\n     avgConfidencePercent (null until backend)", {
    x: 8.62, y: 2.02, w: 3.95, h: 1.05, fontFace: FONT, fontSize: 9.8, color: C.muted, lineSpacingMultiple: 1.3,
  });

  // SessionReport
  card(s, 8.4, 3.35, 4.35, 1.4, C.white, C.borderDark, C.navy);
  s.addText("SessionReport  (Synced to Firestore)", { x: 8.62, y: 3.5, w: 3.9, h: 0.26, fontFace: FONT, fontSize: 12, bold: true, color: C.navy });
  s.addText("PK  id  ·  FK batchId → Batch.id\n     date, startMinute, intervalSeconds\n     attention: (number | null)[]  (no video!)", {
    x: 8.62, y: 3.82, w: 3.95, h: 0.85, fontFace: FONT, fontSize: 9.8, color: C.muted, lineSpacingMultiple: 1.32,
  });

  // SessionAlert
  card(s, 8.4, 4.93, 4.35, 1.42, C.white, C.borderDark, C.amber);
  s.addText("SessionAlert  (1:N)", { x: 8.62, y: 5.08, w: 3.9, h: 0.26, fontFace: FONT, fontSize: 12, bold: true, color: C.navy });
  s.addText("PK  id  ·  FK sessionId, classId\n     type, description, timestamp, duration\n     threshold · reviewStatus: pending|reviewed|dismissed", {
    x: 8.62, y: 5.4, w: 3.95, h: 0.85, fontFace: FONT, fontSize: 9.8, color: C.muted, lineSpacingMultiple: 1.32,
  });

  addFooter(s, 6);
}

// =============================================================================
// SLIDE 7 — END-TO-END TEACHER WORKFLOW
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "06 · User Journey",
    "Connected Daily Teacher Workflow",
    "A single cohesive workflow from class setup through post-lecture reporting and archive review",
  );

  const flowTop = [
    ["1", "Sign In", "Google OAuth or\nEmail/Password\nvia Firebase Auth"],
    ["2", "Create Class", "Name, subject, schedule,\ncamera ID & default\nvideo source"],
    ["3", "Verify Consent", "Confirm DPDP consent\ncounts & on-device\nprivacy policy"],
    ["4", "Start Session", "Duplicate-camera check\ncreates linked active\nMonitoringSession"],
  ];
  const flowBot = [
    ["8", "Session History", "Archive of completed\nsessions with instant\nreport reopening"],
    ["7", "Session Report", "Summary, dips, FPS,\nreliability, CSV &\nPDF export"],
    ["6", "Analytics & Alerts", "Pose/gaze breakdown,\neye closure, alert\nreview / dismiss"],
    ["5", "Live Monitor", "14 FPS feed, gauge,\nblur, angle calibration\n& End Session"],
  ];

  flowTop.forEach(([n, t, d], i) => {
    const xx = 0.65 + i * 3.12;
    card(s, xx, 1.8, 2.7, 1.72, C.white, C.border, C.navy);
    pill(s, xx + 0.18, 1.98, 0.42, 0.3, n, C.navy, C.gold);
    s.addText(t, { x: xx + 0.72, y: 1.96, w: 1.82, h: 0.34, fontFace: FONT, fontSize: 13.5, bold: true, color: C.navy });
    s.addText(d, { x: xx + 0.18, y: 2.42, w: 2.34, h: 0.92, fontFace: FONT, fontSize: 10.5, color: C.muted, lineSpacingMultiple: 1.3 });
    if (i < 3) arrowRight(s, xx + 2.73, 2.55, 0.34, C.amber);
  });

  // Down arrow from step 4 to step 5
  arrowDown(s, 11.24, 3.65, 0.55, C.amber);

  flowBot.forEach(([n, t, d], i) => {
    const xx = 0.65 + i * 3.12;
    const isEnd = n === "8";
    card(s, xx, 4.35, 2.7, 1.72, isEnd ? "F0FDF4" : C.white, isEnd ? C.green : C.border, isEnd ? C.green : C.blue);
    pill(s, xx + 0.18, 4.53, 0.42, 0.3, n, isEnd ? C.green : C.blue, C.white);
    s.addText(t, { x: xx + 0.72, y: 4.51, w: 1.82, h: 0.34, fontFace: FONT, fontSize: 13.5, bold: true, color: C.navy });
    s.addText(d, { x: xx + 0.18, y: 4.97, w: 2.34, h: 0.92, fontFace: FONT, fontSize: 10.5, color: C.muted, lineSpacingMultiple: 1.3 });
    if (i < 3) {
      s.addShape(pptx.ShapeType.leftArrow, {
        x: xx + 2.73,
        y: 5.1,
        w: 0.34,
        h: 0.22,
        fill: { color: C.amber },
        line: { type: "none" },
      });
    }
  });

  // Bottom safeguard strip
  s.addText(
    "Zero duplicate active sessions: Starting two live webcam sessions on the same configured camera ID is blocked automatically with a direct link to the existing active monitor.",
    {
      x: 0.65,
      y: 6.32,
      w: 12.0,
      h: 0.42,
      fontFace: FONT,
      fontSize: 11,
      italic: true,
      color: C.muted,
      align: "center",
    },
  );

  addFooter(s, 7);
}

// =============================================================================
// SLIDE 8 — CORE MODULES WALKTHROUGH
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "07 · Application Modules",
    "Eight Integrated Teacher-Facing Modules",
    "Organized cleanly across Daily Workflow, Analysis & Review, and Governance groups in the sidebar",
  );

  const modules = [
    ["Dashboard", "Daily Workflow", "Total classes, today's & active sessions, recent engagement summaries, pending alerts, and completed sessions.", C.navy],
    ["My Classes", "Daily Workflow", "Create, edit & delete classes; configure camera source; browse per-class session history; launch Start New Session.", C.navy],
    ["Live Monitor", "Daily Workflow", "Real-time feed (webcam / meeting tab / video file), blur toggle, calibration, FPS, lighting check, End Session.", C.green],
    ["Attention Analytics", "Analysis & Review", "Engagement-over-time chart, head pose & gaze %, eye closure rate, FPS, confidence availability, uncertain readings.", C.blue],
    ["Alerts", "Analysis & Review", "Low-engagement, eye-closure & lighting alerts linked to class/session with threshold, duration & review/dismiss.", C.amber],
    ["Session Reports", "Analysis & Review", "Full post-session summary, dips table, reliability stats, manual teacher validation, CSV & PDF exports.", C.blue],
    ["Session History", "Analysis & Review", "Complete archive of past lectures with class, subject, date, duration, engagement bar & report availability.", C.blue],
    ["Privacy & Consent", "Governance", "DPDP readiness score, parent consent counts, safeguard switches, bias/accuracy policy & compliance audit PDF/JSON.", C.green],
  ];

  modules.forEach(([title, grp, desc, col], i) => {
    const colIdx = i % 4;
    const rowIdx = Math.floor(i / 4);
    const xx = 0.55 + colIdx * 3.12;
    const yy = 1.65 + rowIdx * 2.55;
    card(s, xx, yy, 2.86, 2.28, C.white, C.border, col);
    pill(s, xx + 0.2, yy + 0.2, 1.55, 0.26, grp.toUpperCase(), C.bgSoft, col);
    s.addText(title, {
      x: xx + 0.2,
      y: yy + 0.6,
      w: 2.46,
      h: 0.34,
      fontFace: FONT,
      fontSize: 15,
      bold: true,
      color: C.navy,
    });
    s.addText(desc, {
      x: xx + 0.2,
      y: yy + 1.02,
      w: 2.46,
      h: 1.08,
      fontFace: FONT,
      fontSize: 10.5,
      color: C.muted,
      lineSpacingMultiple: 1.28,
    });
  });

  addFooter(s, 8);
}

// =============================================================================
// SLIDE 9 — LIVE MONITOR SHOWCASE (REAL APP SCREENSHOT!)
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "08 · Live Prototype",
    "Working On-Device Live Monitor",
    "Actual screenshot captured during real-time webcam testing — 14 FPS on CPU, full-frame blur enabled, zero cloud upload",
  );

  // Screenshot frame on left
  card(s, 0.55, 1.52, 8.95, 4.95, C.white, C.borderDark);
  if (fs.existsSync(SCREENSHOT)) {
    s.addImage({
      path: SCREENSHOT,
      x: 0.67,
      y: 1.64,
      w: 8.71,
      h: 4.44,
      sizing: { type: "contain", w: 8.71, h: 4.44 },
    });
  }
  s.addText("Captured Live Run:  Class 10 Maths — Board Prep  |  Webcam  |  Database connected", {
    x: 0.67,
    y: 6.14,
    w: 8.71,
    h: 0.24,
    fontFace: FONT,
    fontSize: 9.5,
    color: C.subtle,
    align: "center",
  });

  // Right callout cards
  const callouts = [
    ["14 FPS On-Device", "Smooth CPU inference directly inside browser memory with bundled MediaPipe model.", C.green],
    ["Anonymized Blur Mode", "Full-frame or per-face blur drawn before display — unblurred faces never leave RAM.", C.navy],
    ["Live Head Pose Angles", "Displays calibrated yaw/pitch (-3°/-4°) with one-click neutral baseline reset.", C.blue],
    ["Real-Time Lighting Check", "Monitors room brightness every second and warns on dim or backlit scenes.", C.amber],
  ];
  callouts.forEach(([title, desc, col], i) => {
    const yy = 1.52 + i * 1.28;
    card(s, 9.78, yy, 3.0, 1.11, C.white, C.border, col);
    s.addText(title, {
      x: 9.98,
      y: yy + 0.16,
      w: 2.6,
      h: 0.28,
      fontFace: FONT,
      fontSize: 12.5,
      bold: true,
      color: C.navy,
    });
    s.addText(desc, {
      x: 9.98,
      y: yy + 0.48,
      w: 2.6,
      h: 0.54,
      fontFace: FONT,
      fontSize: 10,
      color: C.muted,
      lineSpacingMultiple: 1.2,
    });
  });

  addFooter(s, 9);
}

// =============================================================================
// SLIDE 10 — TECHNOLOGY STACK & DEPLOYMENT
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "09 · Technology Stack",
    "Modern, Zero-Cost, Open-Standard Architecture",
    "Engineered for instant browser deployment on ordinary classroom laptops with cloud persistence",
  );

  const stackRows = [
    [
      { text: "Layer", options: { bold: true, color: C.white, fill: { color: C.navy } } },
      { text: "Technologies Used", options: { bold: true, color: C.white, fill: { color: C.navy } } },
      { text: "Architectural Role", options: { bold: true, color: C.white, fill: { color: C.navy } } },
    ],
    ["Frontend Framework", "React 19 · TypeScript · TanStack Start & Router", "Type-safe SSR/SPA routing, modular workflow architecture"],
    ["Build & Styling", "Vite 8 · Tailwind CSS v4 · shadcn/ui · Lucide Icons", "Fast builds, accessible UI primitives, calm professional design"],
    ["Computer Vision (Edge)", "@mediapipe/tasks-vision 1.5.0 · Local .task model", "On-device face landmarks, head pose, gaze & eye closure"],
    ["Charts & Exports", "Recharts 2.15 · jsPDF 4.2 · Native Blob CSV", "Engagement timelines, one-page PDF & CSV report exports"],
    ["Authentication", "Firebase Auth (Google OAuth + Email/Password)", "Verified owner access, session handling, password reset"],
    ["Cloud Database", "Cloud Firestore (Enterprise) + Security Rules", "Owner-scoped classes, consent counts & session reports"],
    ["Testing & Quality", "Vitest 4 · ESLint 9 · Prettier · TypeScript tsc", "Unit tests for attention rules, privacy, schedule & reports"],
  ];

  s.addTable(stackRows, {
    x: 0.55,
    y: 1.55,
    w: 12.23,
    h: 3.7,
    fontFace: FONT,
    fontSize: 11.5,
    color: C.ink,
    border: { pt: 0.75, color: C.border },
    fill: { color: C.white },
    valign: "middle",
    colW: [2.5, 4.7, 5.03],
  });

  // Bottom 3 deployment cards
  const deps = [
    ["Zero GPU Requirement", "Runs entirely in Chromium/modern browsers using CPU WASM acceleration."],
    ["Zero Cloud Video Cost", "Because frames never upload, bandwidth and cloud compute bills stay near zero."],
    ["Python Backend Ready", "Clean typed contracts allow plugging in a FastAPI / RTSP CCTV engine in v2."],
  ];
  deps.forEach(([t, d], i) => {
    const xx = 0.55 + i * 4.18;
    card(s, xx, 5.58, 3.86, 1.15, C.navy, C.navy);
    s.addText(t, { x: xx + 0.24, y: 5.76, w: 3.38, h: 0.28, fontFace: FONT, fontSize: 13, bold: true, color: C.gold });
    s.addText(d, { x: xx + 0.24, y: 6.08, w: 3.38, h: 0.5, fontFace: FONT, fontSize: 10.5, color: "E2E8F0" });
  });

  addFooter(s, 10);
}

// =============================================================================
// SLIDE 11 — PRIVACY, CONSENT & DPDP ACT COMPLIANCE
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "10 · Privacy & Governance",
    "Privacy-by-Design & India DPDP Act Framework",
    "Consent-first safeguards ensuring EduTrack AI operates strictly as a teaching aid — never surveillance",
  );

  // Left: 6 Safeguard Controls
  card(s, 0.55, 1.55, 6.1, 5.1, C.white, C.border, C.green);
  s.addText("Technical & Policy Safeguards", {
    x: 0.85,
    y: 1.75,
    w: 5.5,
    h: 0.34,
    fontFace: FONT,
    fontSize: 16,
    bold: true,
    color: C.navy,
  });

  const safeguards = [
    ["Data Minimization", "0 bytes of raw video, photos, audio, or face embeddings are stored."],
    ["Ephemeral RAM Processing", "Every video frame is analyzed in browser memory and discarded instantly."],
    ["No Facial Recognition", "Anonymous positional IDs (#01, #02) reset whenever a student leaves frame."],
    ["Consent-Gated Recording", "Attention saving locks until signed parent consent covers 100% of enrolled seats."],
    ["Aggregate-Only Exports", "CSV and PDF reports contain class-level percentages only — never student names."],
    ["Hardened Firestore Rules", "Strict ownerId checks + email_verified enforcement on all cloud writes."],
  ];
  safeguards.forEach(([t, d], i) => {
    const yy = 2.26 + i * 0.7;
    s.addText(`✓  ${t}`, { x: 0.85, y: yy, w: 5.4, h: 0.24, fontFace: FONT, fontSize: 12, bold: true, color: C.green });
    s.addText(d, { x: 1.15, y: yy + 0.24, w: 5.15, h: 0.34, fontFace: FONT, fontSize: 10.5, color: C.muted });
  });

  // Right: Readiness & Compliance Tools
  card(s, 6.95, 1.55, 5.83, 2.45, C.white, C.border, C.navy);
  s.addText("Built-In Compliance Controls", { x: 7.25, y: 1.75, w: 5.2, h: 0.32, fontFace: FONT, fontSize: 15, bold: true, color: C.navy });
  s.addText(
    "• Live DPDP Readiness Score (0–100%) tracking safeguards & per-class consent\n• Printable Parent / Guardian Notice & Consent Form per class\n• One-click Compliance Audit Log export (PDF & JSON)\n• Instant Purge Memory button to wipe session reports",
    { x: 7.25, y: 2.22, w: 5.2, h: 1.55, fontFace: FONT, fontSize: 11.5, color: C.muted, lineSpacingMultiple: 1.38 },
  );

  // Right bottom: Teaching Aid Principle
  card(s, 6.95, 4.25, 5.83, 2.4, C.goldSoft, C.gold, C.amber);
  s.addText("Core Ethical Principle", { x: 7.25, y: 4.46, w: 5.2, h: 0.32, fontFace: FONT, fontSize: 15, bold: true, color: C.navy });
  s.addText(
    "“Position the system strictly as a teaching-aid and pacing feedback tool — never as a disciplinary, grading, or surveillance instrument.”\n\nAll screens display clear disclaimers that visual cues approximate attention alongside teacher judgment.",
    { x: 7.25, y: 4.9, w: 5.2, h: 1.45, fontFace: FONT, fontSize: 12, color: C.ink, lineSpacingMultiple: 1.32 },
  );

  addFooter(s, 11);
}

// =============================================================================
// SLIDE 12 — CHALLENGES, LIMITATIONS & MITIGATIONS
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "11 · Challenges & Mitigations",
    "Key Technical & Ethical Challenges Addressed",
    "Honest engineering boundaries and how EduTrack AI handles real-world classroom conditions",
  );

  const challRows = [
    [
      { text: "Challenge", options: { bold: true, color: C.white, fill: { color: C.navy } } },
      { text: "Risk / Limitation", options: { bold: true, color: C.white, fill: { color: C.navy } } },
      { text: "Mitigation Implemented in EduTrack AI", options: { bold: true, color: C.white, fill: { color: C.navy } } },
    ],
    [
      "Inference Accuracy",
      "Looking at the board ≠ true cognitive focus; note-takers look down.",
      "Explicit disclaimers everywhere, softer 0.85× look-down weight, and manual teacher baseline validation on Session Reports.",
    ],
    [
      "Lighting & Backlighting",
      "Dim rooms or bright windows behind students reduce landmark confidence.",
      "Automated 1-second luminance probe alerts teachers inside Live Monitor and logs lighting alerts.",
    ],
    [
      "Camera Angle & Occlusion",
      "Side-mounted cameras skew yaw/pitch; masks/glasses hide landmarks.",
      "One-click Angle Calibration zeroes baseline offsets; uncertain/no-face readings are counted separately.",
    ],
    [
      "Real-Time Performance",
      "Detecting 15–20 faces per frame can lag on ordinary laptops.",
      "Detection capped at ~12–15 FPS on CPU with throttled UI pushes and bundled local model loading.",
    ],
    [
      "Bias & Fairness",
      "Face/gaze models may perform unevenly across skin tones or eyewear.",
      "Documented fairness policy requiring diverse lighting/seating pilot checks before institutional rollout.",
    ],
  ];

  s.addTable(challRows, {
    x: 0.55,
    y: 1.6,
    w: 12.23,
    h: 4.55,
    fontFace: FONT,
    fontSize: 11,
    color: C.ink,
    border: { pt: 0.75, color: C.border },
    fill: { color: C.white },
    valign: "middle",
    colW: [2.4, 4.1, 5.73],
  });

  s.addText(
    "Important: Demo baseline records are always badged 'Demo data' and confidence scores show 'Not reported' until a Python backend returns calibrated metrics.",
    {
      x: 0.55,
      y: 6.38,
      w: 12.23,
      h: 0.38,
      fontFace: FONT,
      fontSize: 10.5,
      italic: true,
      color: C.muted,
      align: "center",
    },
  );

  addFooter(s, 12);
}

// =============================================================================
// SLIDE 13 — TESTING, VALIDATION & REVIEW-1 STATUS
// =============================================================================
{
  const s = pptx.addSlide();
  addHeader(
    s,
    "12 · Verification & Status",
    "Review-1 Testing, Validation & Readiness",
    "Automated verification results and honest separation of completed live features vs demo baselines",
  );

  // 4 KPI Cards
  const kpis = [
    ["25 / 25", "Automated unit tests passing", C.green],
    ["0 Errors", "TypeScript · ESLint · Vite build", C.green],
    ["14 FPS", "Observed live webcam speed", C.blue],
    ["11 Routes", "All SSR pages returning HTTP 200", C.navy],
  ];
  kpis.forEach(([val, lbl, col], i) => {
    const xx = 0.55 + i * 3.12;
    card(s, xx, 1.55, 2.86, 1.28, C.white, C.border, col);
    s.addText(val, { x: xx + 0.2, y: 1.78, w: 2.46, h: 0.45, fontFace: FONT, fontSize: 26, bold: true, color: col, align: "center" });
    s.addText(lbl, { x: xx + 0.2, y: 2.3, w: 2.46, h: 0.32, fontFace: FONT, fontSize: 10.5, color: C.muted, align: "center" });
  });

  // Left: Verified Test Suites
  card(s, 0.55, 3.15, 5.95, 3.45, C.white, C.border, C.green);
  s.addText("Verified Test & Quality Coverage", { x: 0.85, y: 3.35, w: 5.3, h: 0.32, fontFace: FONT, fontSize: 15, bold: true, color: C.navy });
  s.addText(
    "• attention.test.ts (10 tests) — head pose, gaze, drowsiness & prompt logic\n• session-report.test.ts (6 tests) — averages, dips, bucketing & CSV export\n• schedule.test.ts (4 tests) — class schedule & today matching\n• privacy.test.ts (4 tests) — consent lock, readiness score & audit log\n• app-routing.test.tsx (1 test) — root route resolution\n• Firestore Security Rules — ESLint verified & deployed",
    { x: 0.85, y: 3.82, w: 5.35, h: 2.45, fontFace: FONT, fontSize: 11.2, color: C.muted, lineSpacingMultiple: 1.42 },
  );

  // Right: Review-1 Live vs Demo Matrix
  card(s, 6.82, 3.15, 5.95, 3.45, C.white, C.border, C.navy);
  s.addText("Live vs Demo Data Transparency", { x: 7.12, y: 3.35, w: 5.3, h: 0.32, fontFace: FONT, fontSize: 15, bold: true, color: C.navy });
  s.addText(
    "REAL & LIVE IN REVIEW-1:\n• Firebase Auth (Google + Email/Pass) & Firestore sync\n• On-device webcam, meeting tab & video file analysis\n• Real-time FPS, pose, gaze, eye closure, lighting & alerts\n• PDF / CSV exports & manual teacher baseline comparison\n\nCLEARLY LABELLED DEMO DATA:\n• Historical baseline sessions (s1–s4), illustrative analytics & alerts awaiting optional Python/CCTV backend.",
    { x: 7.12, y: 3.82, w: 5.35, h: 2.45, fontFace: FONT, fontSize: 11.2, color: C.muted, lineSpacingMultiple: 1.32 },
  );

  addFooter(s, 13);
}

// =============================================================================
// SLIDE 14 — ROADMAP & THANK YOU
// =============================================================================
{
  const s = pptx.addSlide();
  s.background = { color: C.navy };
  s.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.08,
    fill: { color: C.gold },
    line: { type: "none" },
  });

  s.addText("13 · NEXT STEPS & ROADMAP", {
    x: 0.65,
    y: 0.48,
    w: 6,
    h: 0.28,
    fontFace: FONT,
    fontSize: 10,
    bold: true,
    color: C.gold,
    charSpacing: 1.4,
  });
  s.addText("Roadmap Toward Final Review & Pilot", {
    x: 0.65,
    y: 0.78,
    w: 10,
    h: 0.5,
    fontFace: FONT,
    fontSize: 28,
    bold: true,
    color: C.white,
  });

  const phases = [
    ["Phase 2 · Backend Integration", "Connect optional Python / FastAPI + OpenCV/MediaPipe engine for RTSP CCTV streams and calibrated confidence scores."],
    ["Phase 3 · Human Baseline Study", "Validate classification accuracy against manual human-rated classroom logs across lighting, seating & eyewear groups."],
    ["Phase 4 · Multi-Camera Pilot", "Run consented pilot at Saraswati Coaching Classes with institutional policy review and teacher UX feedback."],
  ];
  phases.forEach(([t, d], i) => {
    const xx = 0.65 + i * 4.1;
    s.addShape(pptx.ShapeType.roundRect, {
      x: xx,
      y: 1.68,
      w: 3.8,
      h: 2.28,
      rectRadius: 0.08,
      fill: { color: C.slateDark },
      line: { color: "334155", width: 1 },
    });
    s.addShape(pptx.ShapeType.rect, {
      x: xx,
      y: 1.68,
      w: 3.8,
      h: 0.06,
      fill: { color: C.gold },
      line: { type: "none" },
    });
    s.addText(t, { x: xx + 0.24, y: 1.98, w: 3.32, h: 0.42, fontFace: FONT, fontSize: 14, bold: true, color: C.gold });
    s.addText(d, { x: xx + 0.24, y: 2.52, w: 3.32, h: 1.2, fontFace: FONT, fontSize: 11.5, color: "E2E8F0", lineSpacingMultiple: 1.32 });
  });

  // Closing thank you block
  s.addText("Thank You!", {
    x: 0.65,
    y: 4.55,
    w: 12.0,
    h: 0.72,
    fontFace: FONT,
    fontSize: 40,
    bold: true,
    color: C.white,
    align: "center",
  });
  s.addText("Questions & Feedback Welcome  ·  EduTrack AI — First Project Review", {
    x: 0.65,
    y: 5.32,
    w: 12.0,
    h: 0.4,
    fontFace: FONT,
    fontSize: 15,
    color: C.light,
    align: "center",
  });
  s.addText("Atharv Kudtarkar  ·  atharvkudtarkar4406@gmail.com  ·  Privacy-First Classroom Attention Monitor", {
    x: 0.65,
    y: 6.08,
    w: 12.0,
    h: 0.34,
    fontFace: FONT,
    fontSize: 11.5,
    color: C.gold,
    align: "center",
  });

  addFooter(s, 14, true);
}

fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
await pptx.writeFile({ fileName: OUTPUT });
console.log("Generated:", OUTPUT, "bytes:", fs.statSync(OUTPUT).size);
