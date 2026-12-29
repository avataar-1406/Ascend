import "server-only";
import type { TopicGroup, TopicItem } from "@/components/topic-tracker";

type SubjectLike = {
  id: number;
  name: string;
  department: string;
  code: string;
  description: string;
  sortOrder: number;
};

type UnitLike = { id: number; subjectId: number; name: string; sortOrder: number };

type TopicLike = TopicItem & {
  subjectId: number;
  unitId: number | null;
  sortOrder: number;
};

/**
 * Builds the subject → unit → topic groups consumed by the TopicTracker UI.
 * Topics keep their syllabus order: unit order first, then topic order.
 */
export function groupTopicsBySubject({
  subjects,
  units,
  topics,
  department,
  subjectIds,
}: {
  subjects: SubjectLike[];
  units: UnitLike[];
  topics: TopicLike[];
  department: string;
  subjectIds?: number[];
}): TopicGroup[] {
  const scopedSubjects = subjects
    .filter((subject) => subject.department === department && (!subjectIds || subjectIds.includes(subject.id)))
    .sort((a, b) => a.sortOrder - b.sortOrder || a.id - b.id);

  return scopedSubjects
    .map((subject) => {
      const subjectUnits = units.filter((unit) => unit.subjectId === subject.id).sort((a, b) => a.sortOrder - b.sortOrder);
      const unitOrder = new Map<number, number>(subjectUnits.map((unit, index) => [unit.id, index]));
      const items = topics
        .filter((topic) => topic.subjectId === subject.id)
        .sort((a, b) => {
          const aKey = (unitOrder.get(a.unitId ?? -1) ?? 99) * 10000 + a.sortOrder;
          const bKey = (unitOrder.get(b.unitId ?? -1) ?? 99) * 10000 + b.sortOrder;
          return aKey - bKey;
        })
        .map((topic) => ({
          id: topic.id,
          name: topic.name,
          stage: topic.stage,
          confidence: topic.confidence,
          weak: topic.weak,
          lectureDone: topic.lectureDone,
          notesDone: topic.notesDone,
          practiceDone: topic.practiceDone,
          pyqDone: topic.pyqDone,
          revisionStage: topic.revisionStage,
          nextRevisionOn: topic.nextRevisionOn,
          notes: topic.notes,
          resourceUrl: topic.resourceUrl,
          groupLabel: subjectUnits.find((unit) => unit.id === topic.unitId)?.name,
        }));
      return {
        title: subject.name,
        subtitle: subject.description || subject.code || undefined,
        topics: items,
      };
    })
    .filter((group) => group.topics.length > 0);
}
