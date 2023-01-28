export interface User {
  token: string;
  role: UserType;
  username: string;
  firstName: string;
  lastName: string;
  title?: string;
  picture?: string;
}

export const USER_TYPE = {
  ADMIN: "ADMIN",
  LECTURER: "LECTURER",
  STUDENT: "STUDENT",
} as const;

export type UserType = typeof USER_TYPE[keyof typeof USER_TYPE];
