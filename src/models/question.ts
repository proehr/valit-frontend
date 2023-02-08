export interface Question {
  id: number;
  answers: Answer[];
  questionKey: string;
  questionPosition: number;
  questionType: QuestionType;
  sectionNumber: number;
  choices?: Choice[] | null | undefined;
  visualizationType?: VisualizationType | null | undefined;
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

export interface SingleQuestion {
  question: string;
  answer: string;
}

export const VISUALIZATION_TYPE = {
  SCALE: "SCALE",
  PIE: "PIE",
  BAR: "BAR",
} as const;

export type VisualizationType =
  typeof VISUALIZATION_TYPE[keyof typeof VISUALIZATION_TYPE];
