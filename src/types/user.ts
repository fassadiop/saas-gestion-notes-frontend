export type Role =
  | "ADMIN_SAAS"
  | "ADMIN_TENANT"
  | "ADMIN_IEF"
  | "ADMIN_ACADEMIE"
  | "ADMIN_NATIONAL"
  | "DIRECTEUR"
  | "ENSEIGNANT"
  | "PARENT";

export interface User {
  id: number;
  username: string;
  first_name: string;
  last_name: string;
  email: string;
  role: Role;
  must_change_password: boolean;
}
