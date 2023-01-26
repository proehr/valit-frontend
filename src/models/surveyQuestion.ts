export interface SurveyQuestion {
  index: number;
  question: string;
  type: string;
  options?: string[] | null;
  answer?: string | null;
  isError?: boolean | null;
}
