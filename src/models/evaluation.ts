import { Question } from "./question";

export interface Evaluation {
  id: number;
  shortcode: number;
  course: number;
  type: EvaluationType;
  title: string;
  date: Date;
  questions: Question[];
  participants: number;
  courseName: string
}

export const EVALUATION_TYPE = {
  REGULAR: "REGULAR",
  FINAL: "FINAL",
} as const;

export type EvaluationType =
  typeof EVALUATION_TYPE[keyof typeof EVALUATION_TYPE];

export interface ShortEvaluation {
  endTimeOfLiveFeature: string;
  evaluationType: EvaluationType;
  questions: Question[];
}
