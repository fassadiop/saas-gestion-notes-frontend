import type { Role } from "./roles";

export interface MenuItem {
  label: string;
  path: string;
}

export const menusByRole: Partial<Record<Role, MenuItem[]>> = {
  ADMIN_SAAS: [
    { label: "Établissements", path: "/saas/tenants" },
    { label: "Admins établissement", path: "/saas/admins" },
  ],

  ADMIN_TENANT: [
    { label: "Tableau de bord", path: "/tenant" },
    { label: "Années scolaires", path: "/tenant/annees" },
    { label: "Utilisateurs", path: "/tenant/users" },
    { label: "Classes", path: "/tenant/classes" },
    { label: "Élèves", path: "/tenant/eleves" },
    { label: "Bulletin", path: "/tenant/bulletins" },
  ],

  ENSEIGNANT: [
    { label: "Mes classes", path: "/enseignant/classes" },
    { label: "Saisie des notes", path: "/enseignant/notes" },
  ],
};
