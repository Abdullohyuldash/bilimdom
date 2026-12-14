export type Language = 'uz' | 'ru' | 'en';

export type Grade = 1 | 2 | 3 | 4;

export type GamePhase = 'language' | 'grade' | 'question' | 'result';

export type CharacterMood = 'idle' | 'curious' | 'happy' | 'encouraging';

export type LocalizedText = Record<Language, string>;

export type VisualBlock =
  | {
      kind: 'sequence';
      items: Array<{
        symbol: string;
        color?: 'teal' | 'amber' | 'rose' | 'indigo' | 'emerald' | 'slate';
        label?: LocalizedText;
        missing?: boolean;
      }>;
    }
  | {
      kind: 'steps';
      steps: Array<{
        icon: string;
        text: LocalizedText;
      }>;
    }
  | {
      kind: 'condition';
      conditionLabel: LocalizedText;
      thenLabel: LocalizedText;
      elseLabel?: LocalizedText;
      inputState: LocalizedText;
    }
  | {
      kind: 'cipher';
      pairs: Array<{
        code: string;
        meaning: string;
      }>;
      targetCode: string;
    };

export type QuestionCategory =
  | 'pattern'
  | 'algorithm'
  | 'condition'
  | 'cipher'
  | 'logic'
  | 'informatics';

export interface Question {
  id: string;
  grade: Grade;
  category: QuestionCategory;
  prompt: LocalizedText;
  visual?: VisualBlock;
  options: Record<Language, string[]>;
  correctIndex: number;
  explanation: LocalizedText;
}

export interface QuestionResult {
  questionId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  explanation: LocalizedText;
}

export type SeenQuestionMap = Record<Grade, string[]>;
