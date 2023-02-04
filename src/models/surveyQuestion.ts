export interface SurveyQuestion {
  index: number;
  sectionNumber: number;
  question: string;
  type: string;
  options?: string[] | null;
  answer?: string | null;
  isError?: boolean | null;
}
