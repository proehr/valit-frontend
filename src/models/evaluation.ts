export interface Evaluation {
   id: number;
   answers: [];
   choices: [];
   questionKey: string;
   questionPosition: number;
   questionType: string;
   sectionNumber: number;
}

export const EVALUATION_TYPE = {
  ADMIN: "REGULAR",
  LECTURER: "FINAL",
} as const;

export type EvaluationType = typeof EVALUATION_TYPE[keyof typeof EVALUATION_TYPE];