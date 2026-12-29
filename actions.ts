"use server";

import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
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
  profiles,
  projects,
  questionBank,
  revisionSchedules,
  roadmapItems,
  roadmapMonths,
  studySessions,
  subjects,
  tasks,
  topics,
  userSettings,
  users,
  voiceRecordings,
} from "@/db/schema";
import { destroySession, hashPassword, requireUser, verifyPassword } from "@/lib/auth";
import { addDays, todayIST } from "@/lib/utils";
import { logActivity } from "@/lib/queries";
import { unlink } from "node:fs/promises";
import path from "node:path";

function bump() {
  revalidatePath("/", "layout");
}

const str = (v: FormDataEntryValue | null, fallback = "") => {
  const s = typeof v === "string" ? v.trim() : "";
  return s.length ? s : fallback;
};
const num = (v: FormDataEntryValue | null, fallback = 0) => {
  const n = Number(v ?? "");
  return Number.isFinite(n) ? n : fallback;
};
const nullable = (v: FormDataEntryValue | null) => {
  const s = typeof v === "string" ? v.trim() : "";
  return s.length ? s : null;
};

/* ------------------------------- tasks ------------------------------- */

export async function addTask(formData: FormData): Promise<void> {
  const user = await requireUser();
  const title = str(formData.get("title"));
  if (!title) return;
  await db.insert(tasks).values({
    userId: user.id,
    title,
    department: str(formData.get("department"), "gate"),
    subject: str(formData.get("subject")),
    topic: str(formData.get("topic")),
    priority: str(formData.get("priority"), "medium"),
    estimatedMinutes: num(formData.get("estimatedMinutes"), 30),
    dueDate: str(formData.get("dueDate"), todayIST()),
    dueTime: str(formData.get("dueTime")),
    notes: str(formData.get("notes")),
  });
  await logActivity(user.id, "task", "Task planned", title);
  bump();
}

export async function toggleTask(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(tasks).where(and(eq(tasks.id, id), eq(tasks.userId, user.id))).limit(1);
  if (!row) return;
  const next = row.status === "done" ? "pending" : "done";
  await db
    .update(tasks)
    .set({ status: next, completedAt: next === "done" ? new Date() : null })
    .where(and(eq(tasks.id, id), eq(tasks.userId, user.id)));
  if (next === "done") await logActivity(user.id, "task", "Task completed", row.title);
  bump();
}

export async function updateTask(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db
    .update(tasks)
    .set({
      title: str(formData.get("title"), "Untitled task"),
      department: str(formData.get("department"), "gate"),
      subject: str(formData.get("subject")),
      topic: str(formData.get("topic")),
      priority: str(formData.get("priority"), "medium"),
      estimatedMinutes: num(formData.get("estimatedMinutes"), 30),
      dueDate: str(formData.get("dueDate"), todayIST()),
      dueTime: str(formData.get("dueTime")),
      status: str(formData.get("status"), "pending"),
      notes: str(formData.get("notes")),
    })
    .where(and(eq(tasks.id, id), eq(tasks.userId, user.id)));
  bump();
}

export async function deleteTask(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(tasks).where(and(eq(tasks.id, id), eq(tasks.userId, user.id)));
  bump();
}

/* ------------------------------ roadmap ------------------------------ */

export async function addRoadmapItem(formData: FormData): Promise<void> {
  const user = await requireUser();
  const title = str(formData.get("title"));
  if (!title) return;
  await db.insert(roadmapItems).values({
    userId: user.id,
    year: num(formData.get("year"), 2027),
    month: num(formData.get("month"), 1),
    week: num(formData.get("week"), 1),
    date: nullable(formData.get("date")),
    department: str(formData.get("department"), "gate"),
    subject: str(formData.get("subject")),
    title,
    topic: str(formData.get("topic")),
    startTime: str(formData.get("startTime")),
    endTime: str(formData.get("endTime")),
    plannedMinutes: num(formData.get("plannedMinutes"), 60),
    priority: str(formData.get("priority"), "medium"),
    status: str(formData.get("status"), "planned"),
    notes: str(formData.get("notes")),
    resourceUrl: str(formData.get("resourceUrl")),
  });
  bump();
}

export async function updateRoadmapItem(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db
    .update(roadmapItems)
    .set({
      title: str(formData.get("title"), "Untitled"),
      department: str(formData.get("department"), "gate"),
      subject: str(formData.get("subject")),
      topic: str(formData.get("topic")),
      month: num(formData.get("month"), 1),
      week: num(formData.get("week"), 1),
      date: nullable(formData.get("date")),
      startTime: str(formData.get("startTime")),
      endTime: str(formData.get("endTime")),
      plannedMinutes: num(formData.get("plannedMinutes"), 60),
      priority: str(formData.get("priority"), "medium"),
      status: str(formData.get("status"), "planned"),
      notes: str(formData.get("notes")),
      resourceUrl: str(formData.get("resourceUrl")),
    })
    .where(and(eq(roadmapItems.id, id), eq(roadmapItems.userId, user.id)));
  bump();
}

export async function deleteRoadmapItem(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(roadmapItems).where(and(eq(roadmapItems.id, id), eq(roadmapItems.userId, user.id)));
  bump();
}

export async function duplicateRoadmapItem(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(roadmapItems).where(and(eq(roadmapItems.id, id), eq(roadmapItems.userId, user.id))).limit(1);
  if (!row) return;
  await db.insert(roadmapItems).values({
    userId: row.userId,
    year: row.year,
    month: row.month,
    week: row.week,
    date: row.date ? addDays(row.date, 1) : null,
    department: row.department,
    subject: row.subject,
    title: `${row.title} (copy)`,
    topic: row.topic,
    startTime: row.startTime,
    endTime: row.endTime,
    plannedMinutes: row.plannedMinutes,
    priority: row.priority,
    status: "planned",
    notes: row.notes,
    resourceUrl: row.resourceUrl,
    sortOrder: row.sortOrder + 1,
  });
  bump();
}

export async function setRoadmapStatus(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  const status = str(formData.get("status"), "planned");
  if (!id) return;
  await db.update(roadmapItems).set({ status }).where(and(eq(roadmapItems.id, id), eq(roadmapItems.userId, user.id)));
  if (status === "done") await logActivity(user.id, "roadmap", "Roadmap item completed", str(formData.get("title")));
  bump();
}

export async function saveRoadmapMonth(formData: FormData): Promise<void> {
  const user = await requireUser();
  const month = num(formData.get("month"), 1);
  const year = num(formData.get("year"), 2027);
  const values = {
    headline: str(formData.get("headline")),
    objectives: str(formData.get("objectives")),
    learningTargets: str(formData.get("learningTargets")),
    academicTargets: str(formData.get("academicTargets")),
    projectTargets: str(formData.get("projectTargets")),
    milestone: str(formData.get("milestone")),
    reflection: str(formData.get("reflection")),
  };
  await db
    .insert(roadmapMonths)
    .values({ userId: user.id, year, month, ...values })
    .onConflictDoUpdate({ target: [roadmapMonths.userId, roadmapMonths.year, roadmapMonths.month], set: values });
  bump();
}

/* ------------------------------ curriculum ------------------------------ */

const REVISION_OFFSETS = [7, 21, 60];

async function ensureRevisionPlan(userId: string, topicId: number): Promise<void> {
  const existing = await db.select().from(revisionSchedules).where(eq(revisionSchedules.topicId, topicId));
  if (existing.length) return;
  const today = todayIST();
  await db.insert(revisionSchedules).values(
    REVISION_OFFSETS.map((offset, index) => ({
      userId,
      topicId,
      stage: index + 1,
      dueOn: addDays(today, offset),
    })),
  );
}

export async function updateTopic(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(topics).where(and(eq(topics.id, id), eq(topics.userId, user.id))).limit(1);
  if (!row) return;

  const stage = str(formData.get("stage"), row.stage);
  const patch: Partial<typeof topics.$inferInsert> = {
    stage,
    confidence: num(formData.get("confidence"), row.confidence),
    lectureDone: formData.get("lectureDone") === "on" || formData.get("lectureDone") === "true",
    notesDone: formData.get("notesDone") === "on" || formData.get("notesDone") === "true",
    practiceDone: formData.get("practiceDone") === "on" || formData.get("practiceDone") === "true",
    pyqDone: formData.get("pyqDone") === "on" || formData.get("pyqDone") === "true",
    weak: formData.get("weak") === "on" || formData.get("weak") === "true",
    nextRevisionOn: nullable(formData.get("nextRevisionOn")),
    resourceUrl: formData.has("resourceUrl") ? str(formData.get("resourceUrl")) : row.resourceUrl,
    notes: formData.has("notes") ? str(formData.get("notes")) : row.notes,
    updatedAt: new Date(),
  };
  await db.update(topics).set(patch).where(and(eq(topics.id, id), eq(topics.userId, user.id)));

  if (stage === "practiced" || stage === "revised" || stage === "mastered") {
    await ensureRevisionPlan(user.id, id);
    if (stage !== row.stage) await logActivity(user.id, "curriculum", "Topic advanced", `${row.name} → ${stage}`);
  }
  bump();
}

export async function quickTopicStage(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  const stage = str(formData.get("stage"), "learning");
  if (!id) return;
  const [row] = await db.select().from(topics).where(and(eq(topics.id, id), eq(topics.userId, user.id))).limit(1);
  if (!row) return;
  await db.update(topics).set({ stage, updatedAt: new Date() }).where(and(eq(topics.id, id), eq(topics.userId, user.id)));
  if (stage === "practiced" || stage === "revised" || stage === "mastered") await ensureRevisionPlan(user.id, id);
  await logActivity(user.id, "curriculum", "Topic updated", `${row.name} → ${stage}`);
  bump();
}

export async function toggleWeakTopic(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(topics).where(and(eq(topics.id, id), eq(topics.userId, user.id))).limit(1);
  if (!row) return;
  await db.update(topics).set({ weak: !row.weak, updatedAt: new Date() }).where(and(eq(topics.id, id), eq(topics.userId, user.id)));
  bump();
}

export async function completeRevision(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db
    .select()
    .from(revisionSchedules)
    .where(and(eq(revisionSchedules.id, id), eq(revisionSchedules.userId, user.id)))
    .limit(1);
  if (!row) return;
  const today = todayIST();
  await db.update(revisionSchedules).set({ completedOn: row.completedOn ? null : today }).where(eq(revisionSchedules.id, id));
  await db
    .update(topics)
    .set({ revisionStage: row.completedOn ? row.stage - 1 : row.stage, nextRevisionOn: row.completedOn ? null : row.dueOn })
    .where(eq(topics.id, row.topicId));
  bump();
}

export async function addSubject(formData: FormData): Promise<void> {
  const user = await requireUser();
  const name = str(formData.get("name"));
  if (!name) return;
  await db.insert(subjects).values({
    userId: user.id,
    department: str(formData.get("department"), "college"),
    name,
    code: str(formData.get("code")),
    category: str(formData.get("category"), "college"),
    credits: num(formData.get("credits"), 0),
    semester: str(formData.get("semester")),
    description: str(formData.get("description")),
  });
  bump();
}

export async function addTopic(formData: FormData): Promise<void> {
  const user = await requireUser();
  const name = str(formData.get("name"));
  const subjectId = num(formData.get("subjectId"));
  if (!name || !subjectId) return;
  const [subject] = await db.select().from(subjects).where(and(eq(subjects.id, subjectId), eq(subjects.userId, user.id))).limit(1);
  if (!subject) return;
  await db.insert(topics).values({
    userId: user.id,
    department: subject.department,
    subjectId,
    name,
    sortOrder: 9999,
  });
  bump();
}

export async function deleteSubject(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(subjects).where(and(eq(subjects.id, id), eq(subjects.userId, user.id)));
  bump();
}

/* ------------------------------ study sessions ------------------------------ */

export async function addStudySession(formData: FormData): Promise<void> {
  const user = await requireUser();
  const duration = num(formData.get("durationMinutes"), 0);
  if (duration <= 0) return;
  const day = str(formData.get("day"), todayIST());
  await db.insert(studySessions).values({
    userId: user.id,
    department: str(formData.get("department"), "gate"),
    subject: str(formData.get("subject")),
    topic: str(formData.get("topic")),
    startedAt: new Date(`${day}T${str(formData.get("startTime"), "09:00")}:00`),
    endedAt: new Date(`${day}T${str(formData.get("endTime"), "10:00")}:00`),
    durationMinutes: duration,
    productivity: num(formData.get("productivity"), 3),
    notes: str(formData.get("notes")),
    day,
  });
  await logActivity(user.id, "study", "Study session logged", `${duration} min • ${str(formData.get("department"))}`);
  bump();
}

export async function deleteStudySession(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(studySessions).where(and(eq(studySessions.id, id), eq(studySessions.userId, user.id)));
  bump();
}

export async function saveDailyReview(formData: FormData): Promise<void> {
  const user = await requireUser();
  const day = str(formData.get("day"), todayIST());
  const values = {
    accomplished: str(formData.get("accomplished")),
    learned: str(formData.get("learned")),
    studyHours: num(formData.get("studyHours"), 0),
    incomplete: str(formData.get("incomplete")),
    difficulties: str(formData.get("difficulties")),
    improve: str(formData.get("improve")),
    tomorrow: str(formData.get("tomorrow")),
    rating: num(formData.get("rating"), 0),
  };
  await db
    .insert(dailyReviews)
    .values({ userId: user.id, day, ...values })
    .onConflictDoUpdate({ target: [dailyReviews.userId, dailyReviews.day], set: values });
  await logActivity(user.id, "review", "Daily review saved", day);
  bump();
}

export async function deleteDailyReview(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(dailyReviews).where(and(eq(dailyReviews.id, id), eq(dailyReviews.userId, user.id)));
  bump();
}

/* -------------------------------- habits -------------------------------- */

export async function toggleHabitDay(formData: FormData): Promise<void> {
  const user = await requireUser();
  const habitId = num(formData.get("habitId"));
  const day = str(formData.get("day"), todayIST());
  if (!habitId) return;
  const existing = await db
    .select()
    .from(habitCompletions)
    .where(and(eq(habitCompletions.habitId, habitId), eq(habitCompletions.day, day), eq(habitCompletions.userId, user.id)))
    .limit(1);
  if (existing.length) {
    await db.delete(habitCompletions).where(eq(habitCompletions.id, existing[0].id));
  } else {
    await db.insert(habitCompletions).values({ userId: user.id, habitId, day }).onConflictDoNothing();
  }
  bump();
}

export async function addHabit(formData: FormData): Promise<void> {
  const user = await requireUser();
  const name = str(formData.get("name"));
  if (!name) return;
  const count = await db.select({ n: sql<number>`count(*)::int` }).from(habits).where(eq(habits.userId, user.id));
  await db.insert(habits).values({
    userId: user.id,
    name,
    accent: str(formData.get("accent"), "#26D9FF"),
    targetPerWeek: num(formData.get("targetPerWeek"), 6),
    icon: str(formData.get("icon"), "Sparkles"),
    sortOrder: count[0]?.n ?? 0,
  });
  bump();
}

export async function toggleHabitArchive(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(habits).where(and(eq(habits.id, id), eq(habits.userId, user.id))).limit(1);
  if (!row) return;
  await db.update(habits).set({ archived: !row.archived }).where(eq(habits.id, id));
  bump();
}

export async function deleteHabit(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(habits).where(and(eq(habits.id, id), eq(habits.userId, user.id)));
  bump();
}

/* -------------------------------- focus -------------------------------- */

export async function savePomodoro(formData: FormData): Promise<void> {
  const user = await requireUser();
  const duration = num(formData.get("durationMinutes"), 0);
  if (duration <= 0) return;
  await db.insert(pomodoroSessions).values({
    userId: user.id,
    department: str(formData.get("department")),
    subject: str(formData.get("subject")),
    topic: str(formData.get("topic")),
    mode: str(formData.get("mode"), "25/5"),
    durationMinutes: duration,
    day: todayIST(),
  });
  await db.insert(studySessions).values({
    userId: user.id,
    department: str(formData.get("department"), "gate"),
    subject: str(formData.get("subject")),
    topic: str(formData.get("topic")),
    durationMinutes: duration,
    productivity: num(formData.get("productivity"), 4),
    notes: `Focus Chamber session (${str(formData.get("mode"), "25/5")})`,
    day: todayIST(),
  });
  await logActivity(user.id, "focus", "Focus session complete", `${duration} min`);
  bump();
}

/* ------------------------------- academics ------------------------------- */

export async function saveAttendance(formData: FormData): Promise<void> {
  const user = await requireUser();
  const subjectId = num(formData.get("subjectId"));
  if (!subjectId) return;
  const attended = Math.max(0, num(formData.get("attended"), 0));
  const conducted = Math.max(attended, num(formData.get("conducted"), 0));
  await db
    .insert(attendanceRecords)
    .values({ userId: user.id, subjectId, attended, conducted })
    .onConflictDoUpdate({ target: attendanceRecords.subjectId, set: { attended, conducted, updatedAt: new Date() } });
  bump();
}

export async function saveAcademicRecord(formData: FormData): Promise<void> {
  const user = await requireUser();
  const semester = num(formData.get("semester"));
  const sgpa = num(formData.get("sgpa"));
  if (!semester || sgpa <= 0) return;
  const values = { sgpa: Math.min(10, sgpa), credits: num(formData.get("credits"), 0), note: str(formData.get("note")) };
  await db
    .insert(academicRecords)
    .values({ userId: user.id, semester, ...values })
    .onConflictDoUpdate({ target: [academicRecords.userId, academicRecords.semester], set: values });
  bump();
}

export async function deleteAcademicRecord(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(academicRecords).where(and(eq(academicRecords.id, id), eq(academicRecords.userId, user.id)));
  bump();
}

export async function addAcademicEvent(formData: FormData): Promise<void> {
  const user = await requireUser();
  const title = str(formData.get("title"));
  if (!title) return;
  await db.insert(academicEvents).values({
    userId: user.id,
    title,
    kind: str(formData.get("kind"), "assignment"),
    subject: str(formData.get("subject")),
    date: nullable(formData.get("date")),
    time: str(formData.get("time")),
    dayOfWeek: str(formData.get("dayOfWeek")),
    notes: str(formData.get("notes")),
  });
  bump();
}

export async function deleteAcademicEvent(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(academicEvents).where(and(eq(academicEvents.id, id), eq(academicEvents.userId, user.id)));
  bump();
}

/* ------------------------------- question bank ------------------------------- */

export async function addQuestion(formData: FormData): Promise<void> {
  const user = await requireUser();
  const question = str(formData.get("question"));
  if (!question) return;
  const options = [str(formData.get("option0")), str(formData.get("option1")), str(formData.get("option2")), str(formData.get("option3"))].filter(
    (o) => o.length > 0,
  );
  await db.insert(questionBank).values({
    userId: user.id,
    category: str(formData.get("category"), "GATE ECE"),
    subject: str(formData.get("subject")),
    topic: str(formData.get("topic")),
    question,
    options,
    correctIndex: num(formData.get("correctIndex"), 0),
    explanation: str(formData.get("explanation")),
    difficulty: str(formData.get("difficulty"), "medium"),
    year: str(formData.get("year")),
    marks: num(formData.get("marks"), 1),
    source: str(formData.get("source")),
    origin: str(formData.get("origin"), "user"),
    notes: str(formData.get("notes")),
  });
  bump();
}

export async function updateQuestion(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const options = [str(formData.get("option0")), str(formData.get("option1")), str(formData.get("option2")), str(formData.get("option3"))].filter(
    (o) => o.length > 0,
  );
  await db
    .update(questionBank)
    .set({
      question: str(formData.get("question"), "Question"),
      category: str(formData.get("category"), "GATE ECE"),
      subject: str(formData.get("subject")),
      topic: str(formData.get("topic")),
      options,
      correctIndex: num(formData.get("correctIndex"), 0),
      explanation: str(formData.get("explanation")),
      difficulty: str(formData.get("difficulty"), "medium"),
      marks: num(formData.get("marks"), 1),
      notes: str(formData.get("notes")),
    })
    .where(and(eq(questionBank.id, id), eq(questionBank.userId, user.id)));
  bump();
}

export async function deleteQuestion(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(questionBank).where(and(eq(questionBank.id, id), eq(questionBank.userId, user.id)));
  bump();
}

export async function toggleQuestionBookmark(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(questionBank).where(and(eq(questionBank.id, id), eq(questionBank.userId, user.id))).limit(1);
  if (!row) return;
  await db.update(questionBank).set({ bookmarked: !row.bookmarked }).where(eq(questionBank.id, id));
  bump();
}

export async function importQuestions(formData: FormData): Promise<void> {
  const user = await requireUser();
  const payload = str(formData.get("payload"));
  if (!payload) return;
  type Incoming = {
    category?: string;
    subject?: string;
    topic?: string;
    question?: string;
    options?: string[];
    correctIndex?: number;
    explanation?: string;
    difficulty?: string;
    marks?: number;
    source?: string;
    origin?: string;
  };
  let parsed: Incoming[] = [];
  try {
    const raw = JSON.parse(payload);
    parsed = Array.isArray(raw) ? (raw as Incoming[]) : [raw as Incoming];
  } catch {
    return;
  }
  const rows = parsed
    .filter((q) => q.question)
    .slice(0, 200)
    .map((q) => ({
      userId: user.id,
      category: q.category ?? "GATE ECE",
      subject: q.subject ?? "",
      topic: q.topic ?? "",
      question: q.question as string,
      options: Array.isArray(q.options) ? q.options.slice(0, 6) : [],
      correctIndex: Number.isFinite(q.correctIndex) ? Number(q.correctIndex) : 0,
      explanation: q.explanation ?? "",
      difficulty: q.difficulty ?? "medium",
      marks: q.marks ?? 1,
      source: q.source ?? "Imported by owner",
      origin: q.origin ?? "user",
    }));
  if (rows.length) await db.insert(questionBank).values(rows);
  bump();
}

export async function addMockTest(formData: FormData): Promise<void> {
  const user = await requireUser();
  const name = str(formData.get("name"));
  if (!name) return;
  const breakdownRaw = str(formData.get("breakdown"));
  const breakdown = breakdownRaw
    .split("\n")
    .map((line) => line.split(/[:,]/))
    .filter((parts) => parts.length >= 3)
    .map((parts) => ({ subject: parts[0].trim(), score: Number(parts[1]) || 0, max: Number(parts[2]) || 0 }));
  await db.insert(mockTests).values({
    userId: user.id,
    name,
    kind: str(formData.get("kind"), "full"),
    takenOn: str(formData.get("takenOn"), todayIST()),
    score: num(formData.get("score"), 0),
    maxMarks: num(formData.get("maxMarks"), 100),
    attempted: num(formData.get("attempted"), 0),
    correct: num(formData.get("correct"), 0),
    incorrect: num(formData.get("incorrect"), 0),
    timeMinutes: num(formData.get("timeMinutes"), 0),
    breakdown,
    notes: str(formData.get("notes")),
  });
  await logActivity(user.id, "mock", "Mock test recorded", name);
  bump();
}

export async function deleteMockTest(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(mockTests).where(and(eq(mockTests.id, id), eq(mockTests.userId, user.id)));
  bump();
}

/* --------------------------------- dsa --------------------------------- */

export async function addDsaProblem(formData: FormData): Promise<void> {
  const user = await requireUser();
  const title = str(formData.get("title"));
  if (!title) return;
  await db.insert(dsaProblems).values({
    userId: user.id,
    title,
    url: str(formData.get("url")),
    difficulty: str(formData.get("difficulty"), "easy"),
    topic: str(formData.get("topic")),
    status: str(formData.get("status"), "not_started"),
    attemptedOn: nullable(formData.get("attemptedOn")),
    solution: str(formData.get("solution")),
    timeComplexity: str(formData.get("timeComplexity")),
    spaceComplexity: str(formData.get("spaceComplexity")),
    reattemptOn: nullable(formData.get("reattemptOn")),
    notes: str(formData.get("notes")),
  });
  bump();
}

export async function updateDsaProblem(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(dsaProblems).where(and(eq(dsaProblems.id, id), eq(dsaProblems.userId, user.id))).limit(1);
  if (!row) return;
  const patch: Partial<typeof dsaProblems.$inferInsert> = {};
  if (formData.has("title")) patch.title = str(formData.get("title"), row.title);
  if (formData.has("url")) patch.url = str(formData.get("url"));
  if (formData.has("difficulty")) patch.difficulty = str(formData.get("difficulty"), row.difficulty);
  if (formData.has("topic")) patch.topic = str(formData.get("topic"));
  if (formData.has("status")) patch.status = str(formData.get("status"), row.status);
  if (formData.has("attemptedOn")) patch.attemptedOn = nullable(formData.get("attemptedOn"));
  if (formData.has("solution")) patch.solution = str(formData.get("solution"));
  if (formData.has("timeComplexity")) patch.timeComplexity = str(formData.get("timeComplexity"));
  if (formData.has("spaceComplexity")) patch.spaceComplexity = str(formData.get("spaceComplexity"));
  if (formData.has("reattemptOn")) patch.reattemptOn = nullable(formData.get("reattemptOn"));
  if (formData.has("notes")) patch.notes = str(formData.get("notes"));
  if (Object.keys(patch).length === 0) return;
  await db.update(dsaProblems).set(patch).where(and(eq(dsaProblems.id, id), eq(dsaProblems.userId, user.id)));
  if (patch.status === "solved" || patch.status === "mastered") {
    await logActivity(user.id, "dsa", "Problem marked solved", row.title);
  }
  bump();
}

export async function deleteDsaProblem(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(dsaProblems).where(and(eq(dsaProblems.id, id), eq(dsaProblems.userId, user.id)));
  bump();
}

/* ------------------------------- projects ------------------------------- */

export async function addProject(formData: FormData): Promise<void> {
  const user = await requireUser();
  const name = str(formData.get("name"));
  if (!name) return;
  await db.insert(projects).values({
    userId: user.id,
    name,
    objective: str(formData.get("objective")),
    description: str(formData.get("description")),
    category: str(formData.get("category"), "hardware"),
    department: str(formData.get("department"), "projects"),
    techStack: str(formData.get("techStack")),
    components: str(formData.get("components")),
    repositoryUrl: str(formData.get("repositoryUrl")),
    documentation: str(formData.get("documentation")),
    stages: str(formData.get("stages"))
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((stageName) => ({ name: stageName, done: false })),
    progress: num(formData.get("progress"), 0),
    status: str(formData.get("status"), "idea"),
  });
  bump();
}

export async function updateProject(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(projects).where(and(eq(projects.id, id), eq(projects.userId, user.id))).limit(1);
  if (!row) return;
  const stagesRaw = str(formData.get("stages"));
  let stages = row.stages;
  if (stagesRaw) {
    try {
      stages = JSON.parse(stagesRaw);
    } catch {
      /* keep previous stages */
    }
  }
  await db
    .update(projects)
    .set({
      name: str(formData.get("name"), row.name),
      objective: str(formData.get("objective")),
      description: str(formData.get("description")),
      category: str(formData.get("category"), row.category),
      department: str(formData.get("department"), row.department),
      techStack: str(formData.get("techStack")),
      components: str(formData.get("components")),
      repositoryUrl: str(formData.get("repositoryUrl")),
      documentation: str(formData.get("documentation")),
      stages,
      progress: num(formData.get("progress"), row.progress),
      status: str(formData.get("status"), row.status),
      notes: str(formData.get("notes")),
    })
    .where(and(eq(projects.id, id), eq(projects.userId, user.id)));
  bump();
}

export async function toggleProjectStage(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  const index = num(formData.get("index"), -1);
  if (!id || index < 0) return;
  const [row] = await db.select().from(projects).where(and(eq(projects.id, id), eq(projects.userId, user.id))).limit(1);
  if (!row) return;
  const stages = (row.stages ?? []).map((stage, i) => (i === index ? { ...stage, done: !stage.done } : stage));
  const done = stages.filter((stage) => stage.done).length;
  const progress = stages.length ? Math.round((done / stages.length) * 100) : row.progress;
  const status = progress === 100 ? "completed" : progress > 0 ? "in_progress" : row.status === "completed" ? "planned" : row.status;
  await db.update(projects).set({ stages, progress, status }).where(and(eq(projects.id, id), eq(projects.userId, user.id)));
  await logActivity(user.id, "project", "Project milestone updated", `${row.name} → ${progress}%`);
  bump();
}

export async function deleteProject(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(projects).where(and(eq(projects.id, id), eq(projects.userId, user.id)));
  bump();
}

export async function addOpportunity(formData: FormData): Promise<void> {
  const user = await requireUser();
  const title = str(formData.get("title"));
  if (!title) return;
  await db.insert(opportunities).values({
    userId: user.id,
    organization: str(formData.get("organization"), "—"),
    title,
    category: str(formData.get("category"), "internship"),
    role: str(formData.get("role")),
    eligibility: str(formData.get("eligibility")),
    skills: str(formData.get("skills")),
    deadline: nullable(formData.get("deadline")),
    url: str(formData.get("url")),
    prepNotes: str(formData.get("prepNotes")),
    status: str(formData.get("status"), "tracking"),
  });
  bump();
}

export async function updateOpportunity(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db
    .update(opportunities)
    .set({
      organization: str(formData.get("organization"), "—"),
      title: str(formData.get("title"), "Opportunity"),
      category: str(formData.get("category"), "internship"),
      role: str(formData.get("role")),
      eligibility: str(formData.get("eligibility")),
      skills: str(formData.get("skills")),
      deadline: nullable(formData.get("deadline")),
      url: str(formData.get("url")),
      prepNotes: str(formData.get("prepNotes")),
      appliedOn: nullable(formData.get("appliedOn")),
      status: str(formData.get("status"), "tracking"),
      interviewNotes: str(formData.get("interviewNotes")),
      verified: formData.get("verified") === "on",
    })
    .where(and(eq(opportunities.id, id), eq(opportunities.userId, user.id)));
  bump();
}

export async function deleteOpportunity(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(opportunities).where(and(eq(opportunities.id, id), eq(opportunities.userId, user.id)));
  bump();
}

/* ----------------------------- communication ----------------------------- */

export async function addCommunicationLog(formData: FormData): Promise<void> {
  const user = await requireUser();
  const topic = str(formData.get("topic"));
  if (!topic) return;
  await db.insert(communicationLogs).values({
    userId: user.id,
    day: str(formData.get("day"), todayIST()),
    topic,
    durationMinutes: num(formData.get("durationMinutes"), 15),
    newVocabulary: str(formData.get("newVocabulary")),
    confidence: num(formData.get("confidence"), 3),
    mistakes: str(formData.get("mistakes")),
    improvement: str(formData.get("improvement")),
  });
  bump();
}

export async function deleteCommunicationLog(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(communicationLogs).where(and(eq(communicationLogs.id, id), eq(communicationLogs.userId, user.id)));
  bump();
}

/* -------------------------------- library -------------------------------- */

export async function saveNote(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  const values = {
    title: str(formData.get("title"), "Untitled note"),
    category: str(formData.get("category"), "Personal Knowledge"),
    content: str(formData.get("content")),
    tags: str(formData.get("tags")),
    topicRef: str(formData.get("topicRef")),
    resourceUrl: str(formData.get("resourceUrl")),
    updatedAt: new Date(),
  };
  if (id) {
    await db.update(notes).set(values).where(and(eq(notes.id, id), eq(notes.userId, user.id)));
  } else {
    await db.insert(notes).values({ userId: user.id, ...values });
  }
  bump();
}

export async function toggleNoteFlag(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  const flag = str(formData.get("flag"), "favourite");
  if (!id) return;
  const [row] = await db.select().from(notes).where(and(eq(notes.id, id), eq(notes.userId, user.id))).limit(1);
  if (!row) return;
  await db
    .update(notes)
    .set(flag === "pinned" ? { pinned: !row.pinned } : { favourite: !row.favourite })
    .where(eq(notes.id, id));
  bump();
}

export async function deleteNote(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(notes).where(and(eq(notes.id, id), eq(notes.userId, user.id)));
  bump();
}

/* -------------------------------- journal -------------------------------- */

export async function saveJournalEntry(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  const values = {
    day: str(formData.get("day"), todayIST()),
    title: str(formData.get("title")),
    content: str(formData.get("content")),
    mood: str(formData.get("mood"), "Neutral"),
    tags: str(formData.get("tags")),
  };
  if (id) {
    await db.update(journalEntries).set(values).where(and(eq(journalEntries.id, id), eq(journalEntries.userId, user.id)));
  } else {
    await db.insert(journalEntries).values({ userId: user.id, ...values });
  }
  bump();
}

export async function toggleJournalFavourite(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db.select().from(journalEntries).where(and(eq(journalEntries.id, id), eq(journalEntries.userId, user.id))).limit(1);
  if (!row) return;
  await db.update(journalEntries).set({ favourite: !row.favourite }).where(eq(journalEntries.id, id));
  bump();
}

export async function deleteJournalEntry(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(journalEntries).where(and(eq(journalEntries.id, id), eq(journalEntries.userId, user.id)));
  bump();
}

/* --------------------------------- voice --------------------------------- */

export async function updateVoiceMeta(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db
    .update(voiceRecordings)
    .set({
      title: str(formData.get("title"), "Voice note"),
      description: str(formData.get("description")),
      day: str(formData.get("day"), todayIST()),
    })
    .where(and(eq(voiceRecordings.id, id), eq(voiceRecordings.userId, user.id)));
  bump();
}

export async function deleteVoiceRecording(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  const [row] = await db
    .select()
    .from(voiceRecordings)
    .where(and(eq(voiceRecordings.id, id), eq(voiceRecordings.userId, user.id)))
    .limit(1);
  if (!row) return;
  await db.delete(voiceRecordings).where(eq(voiceRecordings.id, id));
  try {
    const segments = row.storagePath
      .split(/[\\/]/)
      .filter((segment) => segment.length > 0 && segment !== ".data" && segment !== "voice");
    await unlink(path.join(process.cwd(), ".data", "voice", ...segments));
  } catch {
    /* file already gone */
  }
  bump();
}

/* ------------------------------ notifications ------------------------------ */

export async function markNotificationRead(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.update(notifications).set({ readAt: new Date() }).where(and(eq(notifications.id, id), eq(notifications.userId, user.id)));
  bump();
}

export async function markAllNotificationsRead(): Promise<void> {
  const user = await requireUser();
  await db.update(notifications).set({ readAt: new Date() }).where(and(eq(notifications.userId, user.id), sql`${notifications.readAt} is null`));
  bump();
}

export async function createNotification(formData: FormData): Promise<void> {
  const user = await requireUser();
  const title = str(formData.get("title"));
  if (!title) return;
  await db.insert(notifications).values({
    userId: user.id,
    title,
    body: str(formData.get("body")),
    kind: str(formData.get("kind"), "reminder"),
    dueAt: nullable(formData.get("dueAt")) ? new Date(str(formData.get("dueAt"))) : null,
  });
  bump();
}

/* --------------------------------- reports --------------------------------- */

export async function generateMonthlyReport(formData: FormData): Promise<void> {
  const user = await requireUser();
  const today = todayIST();
  const year = num(formData.get("year"), Number(today.slice(0, 4)));
  const month = num(formData.get("month"), Number(today.slice(5, 7)));
  const prefix = `${year}-${String(month).padStart(2, "0")}`;

  const [sessions, allTasks, habitRows, completions, reviews, dsaRows, topicRows, mocks] = await Promise.all([
    db.select().from(studySessions).where(eq(studySessions.userId, user.id)),
    db.select().from(tasks).where(eq(tasks.userId, user.id)),
    db.select().from(habits).where(eq(habits.userId, user.id)),
    db.select().from(habitCompletions).where(eq(habitCompletions.userId, user.id)),
    db.select().from(dailyReviews).where(eq(dailyReviews.userId, user.id)),
    db.select().from(dsaProblems).where(eq(dsaProblems.userId, user.id)),
    db.select().from(topics).where(eq(topics.userId, user.id)),
    db.select().from(mockTests).where(eq(mockTests.userId, user.id)),
  ]);

  const monthSessions = sessions.filter((s) => s.day.startsWith(prefix));
  const minutes = monthSessions.reduce((sum, s) => sum + s.durationMinutes, 0);
  const tasksDone = allTasks.filter((t) => t.status === "done" && t.completedAt?.toISOString().slice(0, 7) === prefix).length;
  const monthHabits = completions.filter((c) => c.day.startsWith(prefix)).length;
  const possible = habitRows.filter((h) => !h.archived).length * 30;
  const started = topicRows.filter((t) => t.stage !== "not_started").length;
  const ratedReviews = reviews.filter((r) => r.day.startsWith(prefix) && r.rating > 0);
  const avgRating = ratedReviews.length ? ratedReviews.reduce((s, r) => s + r.rating, 0) / ratedReviews.length : 0;
  const solved = dsaRows.filter((d) => (d.status === "solved" || d.status === "mastered") && d.attemptedOn?.startsWith(prefix)).length;
  const monthMocks = mocks.filter((m) => m.takenOn.startsWith(prefix));
  const avgMock = monthMocks.length ? monthMocks.reduce((s, m) => s + (m.score / (m.maxMarks || 1)) * 100, 0) / monthMocks.length : 0;

  const byDept = monthSessions.reduce<Record<string, number>>((acc, s) => {
    acc[s.department] = (acc[s.department] ?? 0) + s.durationMinutes;
    return acc;
  }, {});

  const snapshot: Record<string, number | string> = {
    studyMinutes: minutes,
    tasksDone,
    habitCheckins: monthHabits,
    habitConsistency: possible ? Math.round((monthHabits / possible) * 100) : 0,
    topicsStarted: started,
    dsaSolved: solved,
    avgDayRating: Math.round(avgRating * 100) / 100,
    avgMockPercent: Math.round(avgMock),
    reviewsWritten: ratedReviews.length,
  };
  for (const [dept, mins] of Object.entries(byDept)) snapshot[`minutes_${dept}`] = mins;

  const summary = [
    `${year}-${String(month).padStart(2, "0")} — ${Math.round(minutes / 60)} study hours logged across ${monthSessions.length} sessions.`,
    `${tasksDone} tasks completed, ${monthHabits} habit check-ins, ${started} curriculum topics started, ${solved} DSA problems solved.`,
    ratedReviews.length ? `Average self-rating: ${(Math.round(avgRating * 100) / 100).toFixed(2)}/10 over ${ratedReviews.length} daily reviews.` : "No daily reviews written this month.",
    monthMocks.length ? `Mock tests: ${monthMocks.length}, average ${Math.round(avgMock)}%.` : "No mock tests recorded this month.",
  ].join(" ");

  await db
    .insert(monthlyReports)
    .values({ userId: user.id, year, month, summary, snapshot })
    .onConflictDoUpdate({ target: [monthlyReports.userId, monthlyReports.year, monthlyReports.month], set: { summary, snapshot, generatedAt: new Date() } });
  bump();
}

export async function deleteMonthlyReport(formData: FormData): Promise<void> {
  const user = await requireUser();
  const id = num(formData.get("id"));
  if (!id) return;
  await db.delete(monthlyReports).where(and(eq(monthlyReports.id, id), eq(monthlyReports.userId, user.id)));
  bump();
}

/* --------------------------------- settings --------------------------------- */

export async function saveSettings(formData: FormData): Promise<void> {
  const user = await requireUser();
  const values = {
    soundEnabled: formData.get("soundEnabled") === "on",
    reducedMotion: formData.get("reducedMotion") === "on",
    notificationsEnabled: formData.get("notificationsEnabled") === "on",
    pomodoroFocus: Math.max(1, num(formData.get("pomodoroFocus"), 25)),
    pomodoroBreak: Math.max(1, num(formData.get("pomodoroBreak"), 5)),
    dailyStudyTargetMinutes: Math.max(15, num(formData.get("dailyStudyTargetMinutes"), 240)),
    dailyDsaTarget: Math.max(0, num(formData.get("dailyDsaTarget"), 2)),
    attendanceTarget: Math.max(0, Math.min(100, num(formData.get("attendanceTarget"), 75))),
    aiModel: str(formData.get("aiModel"), "auto"),
    aiSendAcademics: formData.get("aiSendAcademics") === "on",
    aiSendPrivate: formData.get("aiSendPrivate") === "on",
    updatedAt: new Date(),
  };
  await db.insert(userSettings).values({ userId: user.id, ...values }).onConflictDoUpdate({ target: userSettings.userId, set: values });
  bump();
}

export async function toggleSound(): Promise<void> {
  const user = await requireUser();
  const [row] = await db.select().from(userSettings).where(eq(userSettings.userId, user.id)).limit(1);
  const next = !(row?.soundEnabled ?? false);
  await db
    .insert(userSettings)
    .values({ userId: user.id, soundEnabled: next, updatedAt: new Date() })
    .onConflictDoUpdate({ target: userSettings.userId, set: { soundEnabled: next, updatedAt: new Date() } });
  bump();
}

export async function markIntroSeen(): Promise<void> {
  const user = await requireUser();
  await db
    .insert(userSettings)
    .values({ userId: user.id, introSeen: true, updatedAt: new Date() })
    .onConflictDoUpdate({ target: userSettings.userId, set: { introSeen: true, updatedAt: new Date() } });
  bump();
}

export async function saveProfile(formData: FormData): Promise<void> {
  const user = await requireUser();
  await db
    .update(profiles)
    .set({
      fullName: str(formData.get("fullName"), "Ansh Tyagi"),
      semester: str(formData.get("semester"), "IV Semester"),
      academicYear: str(formData.get("academicYear"), "Second year"),
      careerVision: str(formData.get("careerVision")),
      targetExam: str(formData.get("targetExam"), "GATE 2028"),
    })
    .where(eq(profiles.userId, user.id));
  bump();
}

export async function changePassword(formData: FormData): Promise<void> {
  const user = await requireUser();
  const current = str(formData.get("current"));
  const next = str(formData.get("next"));
  if (next.length < 8) return;
  const [row] = await db.select().from(users).where(eq(users.id, user.id)).limit(1);
  if (!row || !verifyPassword(current, row.passwordHash)) return;
  await db.update(users).set({ passwordHash: hashPassword(next) }).where(eq(users.id, user.id));
  await logActivity(user.id, "security", "Password changed", "");
  bump();
}

export async function deleteAllData(formData: FormData): Promise<void> {
  const user = await requireUser();
  if (str(formData.get("confirm")) !== "DELETE") return;
  await db.delete(tasks).where(eq(tasks.userId, user.id));
  await db.delete(studySessions).where(eq(studySessions.userId, user.id));
  await db.delete(dailyReviews).where(eq(dailyReviews.userId, user.id));
  await db.delete(habitCompletions).where(eq(habitCompletions.userId, user.id));
  await db.delete(pomodoroSessions).where(eq(pomodoroSessions.userId, user.id));
  await db.delete(communicationLogs).where(eq(communicationLogs.userId, user.id));
  await db.delete(journalEntries).where(eq(journalEntries.userId, user.id));
  await db.delete(notes).where(eq(notes.userId, user.id));
  await db.delete(questionBank).where(eq(questionBank.userId, user.id));
  await db.delete(mockTests).where(eq(mockTests.userId, user.id));
  await db.delete(dsaProblems).where(eq(dsaProblems.userId, user.id));
  await db.delete(opportunities).where(eq(opportunities.userId, user.id));
  await db.delete(projects).where(eq(projects.userId, user.id));
  await db.delete(roadmapItems).where(eq(roadmapItems.userId, user.id));
  await db.delete(monthlyReports).where(eq(monthlyReports.userId, user.id));
  await db.delete(notifications).where(eq(notifications.userId, user.id));
  bump();
}

export async function deleteAccount(formData: FormData): Promise<void> {
  const user = await requireUser();
  if (str(formData.get("confirm")) !== "DELETE") return;
  await db.delete(users).where(eq(users.id, user.id));
  await destroySession();
  redirect("/login");
}
