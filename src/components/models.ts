export interface Todo {
  id: number;
  content: string;
}

export interface Meta {
  totalCount: number;
}

export interface User {
  username: string;
  token: string;
  roles: string[];
  picture?: string;
}

export interface RegisterInput {
  type: string;
  isPassword: boolean;
  label: string;
  answer?: string | null;
  isError: boolean;
  errorMessage?: string | undefined;
  required?: boolean;
}
