import type { Role } from "./roles";

export interface MenuItem {
  label: string;
  path: string;
}

export const menusByRole: Partial<Record<Role, MenuItem[]>> = {
  ADMIN_SAAS: [
    { label: "Établissements", path: "/saas/tenants" },
    { label: "Admins établissement", path: "/saas/admins" },
    { label: "Académies", path: "/saas/academies" },
    { label: "Inspections", path: "/saas/inspections" },

    { label: "Utilisateurs", path: "/saas/users" },
    { label: "Affectations", path: "/saas/scopes" },
  ],

  ADMIN_NATIONAL: [
    { label: "Dashboard National", path: "/national/dashboard" },
  ],

  ADMIN_ACADEMIE: [
    { label: "Dashboard ACADEMIE", path: "/academie/dashboard" },
  ],

  ADMIN_IEF: [
    { label: "Dashboard IEF", path: "/ief/dashboard" },
  ],

  ADMIN_TENANT: [
    { label: "Tableau de bord", path: "/tenant" },
    { label: "Années scolaires", path: "/tenant/annees" },
    { label: "Trimestres", path: "/tenant/trimestres" },
    { label: "Utilisateurs", path: "/tenant/users" },
    { label: "Classes", path: "/tenant/classes" },
    { label: "Élèves", path: "/tenant/eleves" },
    { label: "Bulletin", path: "/tenant/bulletins" },
    { label: "Inscriptions", path: "/inscriptions" },
  ],

  DIRECTEUR: [
    { label: "Tableau de bord", path: "/dashboard" },
    { label: "Classes", path: "/classes" },
    { label: "Élèves", path: "/eleves" },
    { label: "Inscriptions", path: "/inscriptions" }, // 🔥 CRITIQUE
    { label: "Bulletins", path: "/bulletins" },
    { label: "Parents", path: "/parents" },
    { label: "Paramètrage", path: "/parametres-ecole" },
  ],

  ENSEIGNANT: [
    { label: "Mes classes", path: "/enseignant/classes" },
    { label: "Saisie des notes", path: "/enseignant/notes" },
  ],
};