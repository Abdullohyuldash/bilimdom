import {
  CharacterMood,
  GamePhase,
  Grade,
  Language,
  Question,
  QuestionResult,
  SeenQuestionMap,
} from '../types/game';
import { QUESTIONS } from '../data/questions';

export function createEmptySeenMap(): SeenQuestionMap {
  return {
    1: [],
    2: [],
    3: [],
    4: [],
  };
}

export function getQuestionsByGrade(grade: Grade, pool: Question[] = QUESTIONS): Question[] {
  return pool.filter((q) => q.grade === grade);
}

/**
 * Picks one question for the chosen grade without repeating previously seen IDs
 * until every question in that grade has been shown.
 */
export function pickQuestionForGrade(
  grade: Grade,
  seenMap: SeenQuestionMap,
  randomFn: () => number = Math.random,
  pool: Question[] = QUESTIONS,
): { question: Question; nextSeenMap: SeenQuestionMap } {
  const gradeQuestions = getQuestionsByGrade(grade, pool);
  if (gradeQuestions.length === 0) {
    throw new Error(`No questions available for grade ${grade}`);
  }

  const seenForGrade = seenMap[grade] ?? [];
  let candidates = gradeQuestions.filter((q) => !seenForGrade.includes(q.id));
  let resetSeen = false;

  if (candidates.length === 0) {
    candidates = gradeQuestions;
    resetSeen = true;
  }

  const rawIndex = Math.floor(randomFn() * candidates.length);
  const safeIndex = Math.max(0, Math.min(candidates.length - 1, rawIndex));
  const selected = candidates[safeIndex];

  const nextSeenForGrade = resetSeen ? [selected.id] : [...seenForGrade, selected.id];

  return {
    question: selected,
    nextSeenMap: {
      ...seenMap,
      [grade]: nextSeenForGrade,
    },
  };
}

export function evaluateAnswer(question: Question, selectedIndex: number): QuestionResult {
  const isCorrect = selectedIndex === question.correctIndex;
  return {
    questionId: question.id,
    selectedIndex,
    correctIndex: question.correctIndex,
    isCorrect,
    explanation: question.explanation,
  };
}

export function deriveCharacterMood(
  phase: GamePhase,
  result: QuestionResult | null,
): CharacterMood {
  if (phase === 'question') {
    return 'curious';
  }
  if (phase === 'result' && result) {
    return result.isCorrect ? 'happy' : 'encouraging';
  }
  return 'idle';
}

export function pickMessageVariant<T>(items: T[], seed: number): T {
  if (items.length === 0) {
    throw new Error('Cannot pick variant from empty array');
  }
  return items[Math.abs(seed) % items.length];
}

export interface AutostartConfig {
  autostart: boolean;
  language: Language;
  grade: Grade;
}

export function parseInitialStateFromUrl(search: string): AutostartConfig {
  const params = new URLSearchParams(search);
  const autostart = params.get('autostart') === '1';
  const langParam = params.get('lang');
  const gradeParam = Number(params.get('grade'));

  const language: Language =
    langParam === 'uz' || langParam === 'ru' || langParam === 'en' ? langParam : 'uz';
  const grade: Grade =
    gradeParam === 1 || gradeParam === 2 || gradeParam === 3 || gradeParam === 4
      ? gradeParam
      : 1;

  return { autostart, language, grade };
}
