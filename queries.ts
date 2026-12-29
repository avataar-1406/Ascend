import "server-only";
import { cache } from "react";
import { and, asc, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  academicEvents,
  academicRecords,
  attendanceRecords,
  communicationLogs,
  dailyReviews,
  dsaProblems,
  habitCompletions,
  habits,
  journalEntries,
  mockTests,
  monthlyReports,
  notes,
  notifications,
  opportunities,
  pomodoroSessions,
  projects,
  questionBank,
  revisionSchedules,
  roadmapItems,
  roadmapMonths,
  studySessions,
  subjects,
  tasks,
  topics,
  units,
  voiceRecordings,
  activityLog,
} from "@/db/schema";
import { addDays, avg, diffDays, pct, todayIST, weekStart } from "@/lib/utils";

/* ---------------------------------- raw ---------------------------------- */

export const getSubjects = cache(async (userId: string) =>
  db.select().from(subjects).where(eq(subjects.userId, userId)).orderBy(asc(subjects.sortOrder), asc(subjects.id)),
);

export const getUnits = cache(async (userId: string) =>
  db.select().from(units).where(eq(units.userId, userId)).orderBy(asc(units.sortOrder), asc(units.id)),
);

export const getAllTopics = cache(async (userId: string) =>
  db.select().from(topics).where(eq(topics.userId, userId)).orderBy(asc(topics.sortOrder), asc(topics.id)),
);

export const getTasks = cache(async (userId: string) =>
  db.select().from(tasks).where(eq(tasks.userId, userId)).orderBy(asc(tasks.dueDate), asc(tasks.id)),
);

export const getStudySessions = cache(async (userId: string) =>
  db.select().from(studySessions).where(eq(studySessions.userId, userId)).orderBy(desc(studySessions.startedAt)).limit(3000),
);

export const getDailyReviews = cache(async (userId: string) =>
  db.select().from(dailyReviews).where(eq(dailyReviews.userId, userId)).orderBy(desc(dailyReviews.day)).limit(400),
);

export const getHabits = cache(async (userId: string) =>
  db.select().from(habits).where(eq(habits.userId, userId)).orderBy(asc(habits.sortOrder), asc(habits.id)),
);

export const getHabitCompletions = cache(async (userId: string) =>
  db.select().from(habitCompletions).where(eq(habitCompletions.userId, userId)).orderBy(desc(habitCompletions.day)).limit(4000),
);

export const getPomodoros = cache(async (userId: string) =>
  db.select().from(pomodoroSessions).where(eq(pomodoroSessions.userId, userId)).orderBy(desc(pomodoroSessions.completedAt)).limit(1000),
);

export const getAcademicRecords = cache(async (userId: string) =>
  db.select().from(academicRecords).where(eq(academicRecords.userId, userId)).orderBy(asc(academicRecords.semester)),
);

export const getAttendance = cache(async (userId: string) =>
  db.select().from(attendanceRecords).where(eq(attendanceRecords.userId, userId)),
);

export const getAcademicEvents = cache(async (userId: string) =>
  db.select().from(academicEvents).where(eq(academicEvents.userId, userId)).orderBy(asc(academicEvents.date), asc(academicEvents.dayOfWeek)),
);

export const getRoadmapMonths = cache(async (userId: string) =>
  db.select().from(roadmapMonths).where(eq(roadmapMonths.userId, userId)).orderBy(asc(roadmapMonths.month)),
);

export const getRoadmapItems = cache(async (userId: string) =>
  db.select().from(roadmapItems).where(eq(roadmapItems.userId, userId)).orderBy(asc(roadmapItems.date), asc(roadmapItems.sortOrder)),
);

export const getMockTests = cache(async (userId: string) =>
  db.select().from(mockTests).where(eq(mockTests.userId, userId)).orderBy(desc(mockTests.takenOn)),
);

export const getDsaProblems = cache(async (userId: string) =>
  db.select().from(dsaProblems).where(eq(dsaProblems.userId, userId)).orderBy(desc(dsaProblems.createdAt)),
);

export const getQuestions = cache(async (userId: string) =>
  db.select().from(questionBank).where(eq(questionBank.userId, userId)).orderBy(desc(questionBank.createdAt)),
);

export const getRevisions = cache(async (userId: string) =>
  db.select().from(revisionSchedules).where(eq(revisionSchedules.userId, userId)).orderBy(asc(revisionSchedules.dueOn)),
);

export const getProjects = cache(async (userId: string) =>
  db.select().from(projects).where(eq(projects.userId, userId)).orderBy(asc(projects.sortOrder), asc(projects.id)),
);

export const getOpportunities = cache(async (userId: string) =>
  db.select().from(opportunities).where(eq(opportunities.userId, userId)).orderBy(asc(opportunities.sortOrder), asc(opportunities.id)),
);

export const getNotes = cache(async (userId: string) =>
  db.select().from(notes).where(eq(notes.userId, userId)).orderBy(desc(notes.pinned), desc(notes.updatedAt)),
);

export const getJournal = cache(async (userId: string) =>
  db.select().from(journalEntries).where(eq(journalEntries.userId, userId)).orderBy(desc(journalEntries.day), desc(journalEntries.id)),
);

export const getVoiceRecordings = cache(async (userId: string) =>
  db.select().from(voiceRecordings).where(eq(voiceRecordings.userId, userId)).orderBy(desc(voiceRecordings.createdAt)),
);

export const getNotifications = cache(async (userId: string) =>
  db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt)).limit(120),
);

export const getCommunicationLogs = cache(async (userId: string) =>
  db.select().from(communicationLogs).where(eq(communicationLogs.userId, userId)).orderBy(desc(communicationLogs.day)).limit(400),
);

export const getMonthlyReports = cache(async (userId: string) =>
  db.select().from(monthlyReports).where(eq(monthlyReports.userId, userId)).orderBy(desc(monthlyReports.year), desc(monthlyReports.month)),
);

export const getActivity = cache(async (userId: string) =>
  db.select().from(activityLog).where(eq(activityLog.userId, userId)).orderBy(desc(activityLog.createdAt)).limit(40),
);

/* -------------------------------- derived -------------------------------- */

export type TopicRow = Awaited<ReturnType<typeof getAllTopics>>[number];

const STAGE_WEIGHT: Record<string, number> = {
  not_started: 0,
  learning: 0.35,
  practiced: 0.65,
  revised: 0.85,
  mastered: 1,
};

export function topicWeight(topic: TopicRow): number {
  return STAGE_WEIGHT[topic.stage] ?? 0;
}

export type DeptProgress = {
  dept: string;
  total: number;
  started: number;
  mastered: number;
  weak: number;
  percent: number;
};

export function progressByDept(rows: TopicRow[]): DeptProgress[] {
  const map = new Map<string, DeptProgress>();
  for (const t of rows) {
    const entry =
      map.get(t.department) ?? { dept: t.department, total: 0, started: 0, mastered: 0, weak: 0, percent: 0 };
    entry.total += 1;
    if (t.stage !== "not_started") entry.started += 1;
    if (t.stage === "mastered" || t.stage === "revised") entry.mastered += 1;
    if (t.weak) entry.weak += 1;
    entry.percent += topicWeight(t);
    map.set(t.department, entry);
  }
  return [...map.values()]
    .map((d) => ({ ...d, percent: d.total ? Math.round((d.percent / d.total) * 100) : 0 }))
    .sort((a, b) => b.total - a.total);
}

export function deptPercent(rows: TopicRow[], dept: string): number {
  const list = rows.filter((t) => t.department === dept);
  if (!list.length) return 0;
  return Math.round((list.reduce((sum, t) => sum + topicWeight(t), 0) / list.length) * 100);
}

export type CgpaResult = {
  cgpa: number;
  weightedCredits: number;
  creditsKnown: boolean;
  semesters: { semester: number; sgpa: number; credits: number }[];
  bestSemester: number | null;
};

export function computeCgpa(records: { semester: number; sgpa: number; credits: number }[]): CgpaResult {
  const creditsKnown = records.some((r) => r.credits > 0);
  let weighted = 0;
  let totalCredits = 0;
  for (const r of records) {
    const weight = r.credits > 0 ? r.credits : 1;
    weighted += r.sgpa * weight;
    totalCredits += weight;
  }
  const cgpa = totalCredits ? weighted / totalCredits : 0;
  const best = records.length ? records.reduce((a, b) => (b.sgpa > a.sgpa ? b : a)) : null;
  return {
    cgpa: Math.round(cgpa * 1000) / 1000,
    weightedCredits: totalCredits,
    creditsKnown,
    semesters: records.map((r) => ({ semester: r.semester, sgpa: r.sgpa, credits: r.credits })),
    bestSemester: best ? best.semester : null,
  };
}

/** Projects the SGPA needed in the remaining semesters to reach a target CGPA. */
export function projectTargetCgpa(
  records: { semester: number; sgpa: number; credits: number }[],
  target: number,
  remainingSemesters: number,
  creditsPerSemester = 20,
): { possible: boolean; requiredSgpa: number; currentCgpa: number; assumedCredits: number } {
  const current = computeCgpa(records);
  const knownCredits = records.filter((r) => r.credits > 0).reduce((s, r) => s + r.credits, 0);
  const assumedKnown = records.length ? records.length * creditsPerSemester : 0;
  const totalExistingCredits = knownCredits > 0 ? knownCredits : assumedKnown;
  const weightedSum = current.cgpa * totalExistingCredits;
  const futureCredits = remainingSemesters * creditsPerSemester;
  const requiredTotal = target * (totalExistingCredits + futureCredits);
  const requiredSgpa = futureCredits > 0 ? (requiredTotal - weightedSum) / futureCredits : 0;
  return {
    possible: requiredSgpa <= 10 && requiredSgpa >= 0,
    requiredSgpa: Math.round(requiredSgpa * 100) / 100,
    currentCgpa: current.cgpa,
    assumedCredits: creditsPerSemester,
  };
}

export function streaksFromDays(days: string[], today: string): { current: number; longest: number } {
  const set = new Set(days);
  let current = 0;
  let cursor = set.has(today) ? today : addDays(today, -1);
  while (set.has(cursor)) {
    current += 1;
    cursor = addDays(cursor, -1);
  }
  const sorted = [...set].sort();
  let longest = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sorted) {
    if (prev && diffDays(d, prev) === 1) run += 1;
    else run = 1;
    longest = Math.max(longest, run);
    prev = d;
  }
  return { current, longest };
}

/* ------------------------------- dashboard ------------------------------- */

export type Overview = Awaited<ReturnType<typeof getOverview>>;

export const getOverview = cache(async (userId: string) => {
  const today = todayIST();
  const weekStartDay = weekStart(today);
  const monthPrefix = today.slice(0, 7);

  const [topicRows, taskRows, sessions, reviews, habitRows, completions, pomodoros, records, dsaRows, mockRows, projectRows, revisionRows, activity] =
    await Promise.all([
      getAllTopics(userId),
      getTasks(userId),
      getStudySessions(userId),
      getDailyReviews(userId),
      getHabits(userId),
      getHabitCompletions(userId),
      getPomodoros(userId),
      getAcademicRecords(userId),
      getDsaProblems(userId),
      getMockTests(userId),
      getProjects(userId),
      getRevisions(userId),
      getActivity(userId),
    ]);

  const minutesOn = (day: string) => sessions.filter((s) => s.day === day).reduce((sum, s) => sum + s.durationMinutes, 0);
  const todayMinutes = minutesOn(today);
  const weekMinutes = sessions.filter((s) => s.day >= weekStartDay).reduce((sum, s) => sum + s.durationMinutes, 0);
  const monthMinutes = sessions.filter((s) => s.day.startsWith(monthPrefix)).reduce((sum, s) => sum + s.durationMinutes, 0);

  const todayTasks = taskRows.filter((t) => t.dueDate === today);
  const completedTasks = taskRows.filter((t) => t.status === "done").length;
  const pendingTasks = taskRows.filter((t) => t.status !== "done" && t.dueDate <= today).length;

  const activeHabits = habitRows.filter((h) => !h.archived);
  const habitDays = [...new Set(completions.map((c) => c.day))];
  const habitStreak = streaksFromDays(habitDays, today).current;
  const habitToday = completions.filter((c) => c.day === today).length;

  const deptProgress = progressByDept(topicRows);
  const overallPercent = topicRows.length
    ? Math.round((topicRows.reduce((sum, t) => sum + topicWeight(t), 0) / topicRows.length) * 100)
    : 0;

  const dsaSolved = dsaRows.filter((d) => d.status === "solved" || d.status === "mastered").length;
  const dsaAttempted = dsaRows.filter((d) => d.status !== "not_started").length;

  const series = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(weekStartDay, i);
    return {
      day,
      minutes: minutesOn(day),
      tasksDone: taskRows.filter((t) => t.status === "done" && t.completedAt?.toISOString().slice(0, 10) === day).length,
    };
  });

  const yesterday = addDays(today, -1);
  const last30 = Array.from({ length: 30 }, (_, i) => {
    const day = addDays(today, -29 + i);
    return { day, minutes: minutesOn(day) };
  });

  const learningDistribution = Object.entries(
    sessions.reduce<Record<string, number>>((acc, s) => {
      acc[s.department] = (acc[s.department] ?? 0) + s.durationMinutes;
      return acc;
    }, {}),
  )
    .map(([dept, minutes]) => ({ dept, minutes }))
    .sort((a, b) => b.minutes - a.minutes);

  const weakTopics = topicRows
    .filter((t) => t.weak || (t.stage !== "not_started" && t.confidence > 0 && t.confidence <= 2))
    .slice(0, 8);

  const dueRevisions = revisionRows.filter((r) => !r.completedOn && r.dueOn <= today);

  const cgpa = computeCgpa(records);

  const todayReview = reviews.find((r) => r.day === today) ?? null;
  const yesterdayReview = reviews.find((r) => r.day === yesterday) ?? null;

  return {
    today,
    yesterday,
    weekStartDay,
    todayMinutes,
    weekMinutes,
    monthMinutes,
    yesterdayMinutes: minutesOn(yesterday),
    todayTasks,
    allTasks: taskRows,
    completedTasks,
    pendingTasks,
    activeHabits,
    habitToday,
    habitStreak,
    deptProgress,
    overallPercent,
    dsaSolved,
    dsaAttempted,
    dsaTotal: dsaRows.length,
    gatePercent: deptPercent(topicRows, "gate"),
    pythonPercent: deptPercent(topicRows, "python"),
    aiPercent: deptPercent(topicRows, "aiml"),
    collegePercent: deptPercent(topicRows, "college"),
    dsaPercent: deptPercent(topicRows, "dsa"),
    hardwarePercent: deptPercent(topicRows, "hardware"),
    englishPercent: deptPercent(topicRows, "english"),
    gateTopicsStarted: topicRows.filter((t) => t.department === "gate" && t.stage !== "not_started").length,
    gateTopicsTotal: topicRows.filter((t) => t.department === "gate").length,
    series,
    last30,
    learningDistribution,
    weakTopics,
    dueRevisions,
    cgpa,
    todayReview,
    yesterdayReview,
    pomodoroCount: pomodoros.length,
    pomodoroMinutes: pomodoros.reduce((sum, p) => sum + p.durationMinutes, 0),
    topicRows,
    mockAverage: mockRows.length ? avg(mockRows.map((m) => (m.score / (m.maxMarks || 1)) * 100)) : 0,
    projectCount: projectRows.length,
    projectsInProgress: projectRows.filter((p) => p.progress > 0 && p.progress < 100).length,
    activity,
    reviews,
  };
});

/* ------------------------------- analytics ------------------------------- */

export const getAnalytics = cache(async (userId: string) => {
  const today = todayIST();
  const [topicRows, taskRows, sessions, habitRows, completions, reviews, mockRows, dsaRows, commRows, pomodoros] =
    await Promise.all([
      getAllTopics(userId),
      getTasks(userId),
      getStudySessions(userId),
      getHabits(userId),
      getHabitCompletions(userId),
      getDailyReviews(userId),
      getMockTests(userId),
      getDsaProblems(userId),
      getCommunicationLogs(userId),
      getPomodoros(userId),
    ]);

  // last 14 days study minutes
  const daily = Array.from({ length: 14 }, (_, i) => {
    const day = addDays(today, -13 + i);
    const minutes = sessions.filter((s) => s.day === day).reduce((sum, s) => sum + s.durationMinutes, 0);
    const doneTasks = taskRows.filter((t) => t.status === "done" && t.completedAt && t.completedAt.toISOString().slice(0, 10) === day).length;
    return { day, minutes, tasksDone: doneTasks };
  });

  // 8-week study trend
  const weekly = Array.from({ length: 8 }, (_, i) => {
    const start = addDays(weekStart(today), -7 * (7 - i));
    const end = addDays(start, 6);
    const minutes = sessions.filter((s) => s.day >= start && s.day <= end).reduce((sum, s) => sum + s.durationMinutes, 0);
    return { week: start, minutes };
  });

  const deptMinutes = Object.entries(
    sessions.reduce<Record<string, number>>((acc, s) => {
      acc[s.department] = (acc[s.department] ?? 0) + s.durationMinutes;
      return acc;
    }, {}),
  ).map(([dept, minutes]) => ({ dept, minutes }));

  // Consistency: completed habits vs possible, last 30 days
  const activeHabits = habitRows.filter((h) => !h.archived);
  const last30 = Array.from({ length: 30 }, (_, i) => addDays(today, -29 + i));
  const habitSet = new Set(completions.map((c) => `${c.habitId}:${c.day}`));
  let possible = 0;
  let done = 0;
  for (const day of last30) {
    for (const h of activeHabits) {
      possible += 1;
      if (habitSet.has(`${h.id}:${day}`)) done += 1;
    }
  }
  const consistency = possible ? Math.round((done / possible) * 100) : 0;

  // subject-level radar: key GATE subjects by completion
  const gateSubjects = [...new Set(topicRows.filter((t) => t.department === "gate").map((t) => t.subjectId))];
  const subjectNames = new Map((await getSubjects(userId)).map((s) => [s.id, s.name]));
  const radar = gateSubjects.map((subjectId) => {
    const list = topicRows.filter((t) => t.subjectId === subjectId);
    const percent = list.length ? Math.round((list.reduce((sum, t) => sum + topicWeight(t), 0) / list.length) * 100) : 0;
    const weak = list.filter((t) => t.weak).length;
    return { subject: subjectNames.get(subjectId) ?? "Subject", percent, weak, topics: list.length };
  });

  const dsaByDifficulty = ["easy", "medium", "hard"].map((difficulty) => {
    const list = dsaRows.filter((d) => d.difficulty === difficulty);
    return {
      difficulty,
      total: list.length,
      solved: list.filter((d) => d.status === "solved" || d.status === "mastered").length,
    };
  });

  return {
    today,
    daily,
    weekly,
    deptMinutes,
    consistency,
    radar,
    dsaByDifficulty,
    mockTrend: [...mockRows].reverse().map((m) => ({ name: m.name, date: m.takenOn, percent: Math.round((m.score / (m.maxMarks || 1)) * 100) })),
    reviews,
    communication: commRows,
    pomodoros: pomodoros.length,
    habitRows: activeHabits,
    completions,
    topicRows,
    taskRows,
    sessions,
  };
});

export async function logActivity(userId: string, kind: string, title: string, detail = ""): Promise<void> {
  await db.insert(activityLog).values({ userId, kind, title, detail });
}

/** Attendance rows joined with subject names. */
export const getAttendanceWithSubjects = cache(async (userId: string) => {
  const [subjectRows, attendanceRows] = await Promise.all([getSubjects(userId), getAttendance(userId)]);
  return subjectRows
    .filter((s) => s.department === "college" || s.semester !== "")
    .map((subject) => {
      const record = attendanceRows.find((a) => a.subjectId === subject.id);
      const attended = record?.attended ?? 0;
      const conducted = record?.conducted ?? 0;
      return {
        subjectId: subject.id,
        name: subject.name,
        code: subject.code,
        credits: subject.credits,
        attended,
        conducted,
        percent: conducted ? Math.round((attended / conducted) * 100) : 0,
      };
    });
});

export const getUpcomingDeadlines = cache(async (userId: string) => {
  const today = todayIST();
  const [taskRows, events, opps] = await Promise.all([getTasks(userId), getAcademicEvents(userId), getOpportunities(userId)]);
  const items: { label: string; kind: string; date: string; href: string }[] = [];
  for (const t of taskRows) {
    if (t.status !== "done" && t.dueDate >= today) items.push({ label: t.title, kind: "Task", date: t.dueDate, href: "/daily" });
  }
  for (const e of events) {
    if (e.date && e.date >= today) items.push({ label: e.title, kind: e.kind, date: e.date, href: "/academics" });
  }
  for (const o of opps) {
    if (o.deadline && o.deadline >= today) items.push({ label: `${o.organization} — ${o.title}`, kind: "Opportunity", date: o.deadline, href: "/projects" });
  }
  return items.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 8);
});

export const getCounts = cache(async (userId: string) => {
  const [noteCount, journalCount, voiceCount, questionCount] = await Promise.all([
    db.select({ n: sql<number>`count(*)::int` }).from(notes).where(eq(notes.userId, userId)),
    db.select({ n: sql<number>`count(*)::int` }).from(journalEntries).where(eq(journalEntries.userId, userId)),
    db.select({ n: sql<number>`count(*)::int` }).from(voiceRecordings).where(eq(voiceRecordings.userId, userId)),
    db.select({ n: sql<number>`count(*)::int` }).from(questionBank).where(eq(questionBank.userId, userId)),
  ]);
  return {
    notes: noteCount[0]?.n ?? 0,
    journal: journalCount[0]?.n ?? 0,
    voice: voiceCount[0]?.n ?? 0,
    questions: questionCount[0]?.n ?? 0,
  };
});

/** Ensures a habit completion row exists / removes it (used by habit toggles). */
export async function currentWeekMinutesFor(userId: string, dept: string): Promise<number> {
  const rows = await db
    .select({ total: sql<number>`coalesce(sum(duration_minutes), 0)::int` })
    .from(studySessions)
    .where(and(eq(studySessions.userId, userId), eq(studySessions.department, dept), gte(studySessions.day, weekStart(todayIST()))));
  return rows[0]?.total ?? 0;
}
