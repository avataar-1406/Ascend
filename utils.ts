export const IST = "Asia/Kolkata";

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

const istDate = new Intl.DateTimeFormat("en-CA", { timeZone: IST, year: "numeric", month: "2-digit", day: "2-digit" });
const istTime = new Intl.DateTimeFormat("en-GB", { timeZone: IST, hour: "2-digit", minute: "2-digit", hour12: false });
const istWeekday = new Intl.DateTimeFormat("en-GB", { timeZone: IST, weekday: "long" });

export function todayIST(): string {
  return istDate.format(new Date());
}

export function nowIST(): { date: string; time: string; weekday: string } {
  const now = new Date();
  return { date: istDate.format(now), time: istTime.format(now), weekday: istWeekday.format(now) };
}

export function isoToDate(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
}

export function dateToIso(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function addDays(value: string, days: number): string {
  const d = isoToDate(value);
  d.setUTCDate(d.getUTCDate() + days);
  return dateToIso(d);
}

/** Monday-based week start. */
export function weekStart(value: string): string {
  const d = isoToDate(value);
  const dow = d.getUTCDay();
  d.setUTCDate(d.getUTCDate() - ((dow + 6) % 7));
  return dateToIso(d);
}

export function weekDays(start: string): string[] {
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

export function diffDays(a: string, b: string): number {
  return Math.round((isoToDate(a).getTime() - isoToDate(b).getTime()) / 86400000);
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function monthName(m: number): string {
  return MONTHS[(m - 1 + 12) % 12];
}
export function monthShort(m: number): string {
  return MONTHS_SHORT[(m - 1 + 12) % 12];
}
export function prettyDate(value: string | null | undefined): string {
  if (!value) return "—";
  const d = isoToDate(value.slice(0, 10));
  if (Number.isNaN(d.getTime())) return value;
  return `${d.getUTCDate()} ${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
export function weekdayOf(value: string): string {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short" }).format(isoToDate(value));
}

export function hoursLabel(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

export function pct(part: number, total: number): number {
  if (!total) return 0;
  return clamp(Math.round((part / total) * 100), 0, 100);
}

export function avg(values: number[]): number {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export const DEPT_META: Record<string, { name: string; short: string; accent: string }> = {
  gate: { name: "GATE ECE", short: "GATE", accent: "#4285FF" },
  dsa: { name: "C++ & DSA", short: "DSA", accent: "#26D9FF" },
  python: { name: "Python", short: "PY", accent: "#8657FF" },
  aiml: { name: "AI & ML", short: "AI/ML", accent: "#C05BFF" },
  college: { name: "College", short: "COL", accent: "#4285FF" },
  projects: { name: "Projects", short: "PRJ", accent: "#7FE6FF" },
  english: { name: "English", short: "ENG", accent: "#C05BFF" },
  hardware: { name: "Hardware", short: "HW", accent: "#26D9FF" },
};

export const DEPT_KEYS = ["gate", "dsa", "python", "aiml", "college", "projects", "english", "hardware"] as const;

export function deptName(key: string): string {
  return DEPT_META[key]?.name ?? key.charAt(0).toUpperCase() + key.slice(1);
}
export function deptAccent(key: string): string {
  return DEPT_META[key]?.accent ?? "#4285FF";
}

export const PRIORITIES = ["high", "medium", "low"] as const;
export const TASK_STATUSES = ["pending", "in_progress", "done", "missed"] as const;
export const TOPIC_STAGES = ["not_started", "learning", "practiced", "revised", "mastered"] as const;
export const DSA_STATUSES = ["not_started", "attempted", "solved", "needs_revision", "mastered"] as const;
export const MOODS = ["Happy", "Motivated", "Focused", "Neutral", "Stressed", "Tired", "Sad"] as const;
export const NOTE_CATEGORIES = [
  "GATE Notes",
  "ECE Academics",
  "C++ DSA",
  "Python",
  "AI/ML",
  "Semiconductor",
  "Projects",
  "Communication",
  "Personal Knowledge",
] as const;

export function titleCase(value: string): string {
  return value
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

export function safeNumber(value: FormDataEntryValue | null | undefined, fallback = 0): number {
  const n = Number(value ?? "");
  return Number.isFinite(n) ? n : fallback;
}

export function safeString(value: FormDataEntryValue | null | undefined, fallback = ""): string {
  const s = typeof value === "string" ? value.trim() : "";
  return s.length ? s : fallback;
}

export function optionalString(value: FormDataEntryValue | null | undefined): string | null {
  const s = typeof value === "string" ? value.trim() : "";
  return s.length ? s : null;
}

/** Minimal, XSS-safe markdown → HTML (input is escaped before any transformation). */
export function renderMarkdown(src: string): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const inline = (s: string) =>
    s
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|\W)\*([^*]+)\*/g, "$1<em>$2</em>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer noopener">$1</a>');

  const lines = src.replace(/\r\n/g, "\n").split("\n");
  let html = "";
  let inCode = false;
  let inList = false;
  const closeList = () => {
    if (inList) {
      html += "</ul>";
      inList = false;
    }
  };
  for (const raw of lines) {
    const escaped = esc(raw);
    if (escaped.trim().startsWith("```")) {
      closeList();
      html += inCode ? "</code></pre>" : "<pre><code>";
      inCode = !inCode;
      continue;
    }
    if (inCode) {
      html += `${escaped}\n`;
      continue;
    }
    const heading = /^(#{1,3})\s+(.*)$/.exec(escaped);
    if (heading) {
      closeList();
      const level = heading[1].length;
      html += `<h${level}>${inline(heading[2])}</h${level}>`;
      continue;
    }
    const bullet = /^\s*[-*]\s+(.*)$/.exec(escaped);
    if (bullet) {
      if (!inList) {
        html += "<ul>";
        inList = true;
      }
      html += `<li>${inline(bullet[1])}</li>`;
      continue;
    }
    const quote = /^&gt;\s?(.*)$/.exec(escaped);
    if (quote) {
      closeList();
      html += `<blockquote>${inline(quote[1])}</blockquote>`;
      continue;
    }
    if (!escaped.trim()) {
      closeList();
      continue;
    }
    closeList();
    html += `<p>${inline(escaped)}</p>`;
  }
  if (inList) html += "</ul>";
  if (inCode) html += "</code></pre>";
  return html;
}
