


export type UserRole = "admin" | "teacher" | "student" | "family";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}
