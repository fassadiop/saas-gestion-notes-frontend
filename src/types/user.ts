export type Role =
  | "ADMIN_SAAS"
  | "ADMIN_TENANT"
  | "DIRECTEUR"
  | "ENSEIGNANT"
  | "PARENT";

export interface User {
  id: number;
  username: string;
  email: string;
  role: Role;
  must_change_password: boolean;
}
