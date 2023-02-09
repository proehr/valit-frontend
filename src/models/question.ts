export interface Question {
  id: number;
  answers: Answer[];
  questionKey: string;
  questionPosition: number;
  questionType: QuestionType;
  visualizationType: VisualizationType;
  sectionNumber: number;
  choices?: Choice[] | null | undefined;
  isError?: boolean;
}

export interface Answer {
  account: number;
  value: number | string;
}

export interface Choice {
  choiceKey: string;
  choiceValue: number;
}

export const QUESTION_TYPE = {
  TEXT: "TEXT",
  CHOICE: "CHOICE",
} as const;

export type QuestionType = typeof QUESTION_TYPE[keyof typeof QUESTION_TYPE];

export const VISUALIZATION_TYPE = {
  SCALE: "SCALE",
  BAR: "BAR",
  PIE: "PIE",
} as const;

export type VisualizationType =
  typeof VISUALIZATION_TYPE[keyof typeof VISUALIZATION_TYPE];

export interface SingleQuestion {
  question: string;
  answer: string;
}

export interface StudentAnswers {
  id: number;
  questionType: QuestionType;
  answer: { value: string | number | null };
}
