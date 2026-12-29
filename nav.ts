export type NavItem = {
  href: string;
  label: string;
  icon: string;
  group: string;
  blurb: string;
};

export const NAV_GROUPS = ["Core", "Engineering", "Career", "Performance", "Knowledge", "Intelligence", "System"] as const;

export const NAV_ITEMS: NavItem[] = [
  { href: "/command", label: "Command Center", icon: "Gauge", group: "Core", blurb: "Mission control overview" },
  { href: "/roadmap", label: "Master Roadmap", icon: "Route", group: "Core", blurb: "2027 year → month → week → day plan" },
  { href: "/gate", label: "GATE 2028", icon: "GraduationCap", group: "Core", blurb: "Syllabus, tracking, mocks, revision" },
  { href: "/academics", label: "ECE Academics", icon: "School", group: "Engineering", blurb: "Semester IV subjects, attendance, CGPA" },
  { href: "/dsa", label: "C++ & DSA", icon: "Binary", group: "Engineering", blurb: "C++ curriculum and LeetCode tracker" },
  { href: "/python", label: "Python Laboratory", icon: "Terminal", group: "Engineering", blurb: "Python curriculum and projects" },
  { href: "/aiml", label: "AI & Machine Learning", icon: "BrainCircuit", group: "Engineering", blurb: "Maths → ML → deep learning → modern AI" },
  { href: "/hardware", label: "Semiconductor Lab", icon: "Cpu", group: "Engineering", blurb: "Digital design, HDL, VLSI, GPU, embedded" },
  { href: "/projects", label: "Projects & Internships", icon: "Rocket", group: "Career", blurb: "Projects, opportunities, internship vault" },
  { href: "/communication", label: "Communication Skills", icon: "Mic", group: "Career", blurb: "English, speaking and interview practice" },
  { href: "/daily", label: "Daily Performance", icon: "CalendarCheck", group: "Performance", blurb: "Study sessions and eight-question review" },
  { href: "/habits", label: "Habit Universe", icon: "Sparkles", group: "Performance", blurb: "Daily check-ins, streaks, heatmaps" },
  { href: "/focus", label: "Focus Chamber", icon: "Timer", group: "Performance", blurb: "Pomodoro and deep work timer" },
  { href: "/library", label: "Knowledge Library", icon: "Library", group: "Knowledge", blurb: "Markdown notes and knowledge graph" },
  { href: "/journal", label: "Personal Journal", icon: "PenLine", group: "Knowledge", blurb: "Private entries with mood tracking" },
  { href: "/voice", label: "Voice Diary", icon: "AudioLines", group: "Knowledge", blurb: "Record and replay voice notes" },
  { href: "/mentor", label: "AI Mentor", icon: "Bot", group: "Intelligence", blurb: "Context-aware learning mentor" },
  { href: "/questions", label: "Question Bank", icon: "ListChecks", group: "Intelligence", blurb: "Practice, quizzes and mistake review" },
  { href: "/analytics", label: "Analytics & Intelligence", icon: "ChartLine", group: "Intelligence", blurb: "Weak topic radar, trends, consistency" },
  { href: "/reports", label: "Monthly Reports", icon: "FileText", group: "Intelligence", blurb: "Monthly Ansh Report and snapshots" },
  { href: "/settings", label: "Settings & Security", icon: "ShieldCheck", group: "System", blurb: "Account, privacy, export, backup" },
];

export const NAV_BY_HREF = new Map(NAV_ITEMS.map((item) => [item.href, item]));

export function navLabel(pathname: string): string {
  const exact = NAV_BY_HREF.get(pathname);
  if (exact) return exact.label;
  const parent = NAV_ITEMS.find((item) => pathname.startsWith(`${item.href}/`));
  return parent?.label ?? "ASCEND";
}
