export interface DataFile {
  id: number;
  sectionNumber: number;
  name: string;
  type: string;
  image?: string | null;
  // lecturer: Lecturer;
}
// export const LECTURER_TYPE = {
//   LECTURER: "LECTURER",
// } as const;

// export type Lecturer = typeof LECTURER_TYPE[keyof typeof LECTURER_TYPE];