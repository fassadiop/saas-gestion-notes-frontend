export const Roles = {
  ADMIN_SAAS: "ADMIN_SAAS",
  ADMIN_TENANT: "ADMIN_TENANT",
  DIRECTEUR: "DIRECTEUR",
  ENSEIGNANT: "ENSEIGNANT",
  PARENT: "PARENT",
} as const;

export type Role = keyof typeof Roles;
