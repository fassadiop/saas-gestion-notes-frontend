// src/auth/roleRedirect.ts

import { Roles } from "../rbac/roles";
import type { Role } from "../types/user";

interface RoleRedirectParams {
  role: Role;
  mustChangePassword: boolean;
}

export function roleRedirect({
  role,
  mustChangePassword,
}: RoleRedirectParams): string {

  // 🔐 PRIORITÉ ABSOLUE : changement de mot de passe
  if (mustChangePassword) {
    switch (role) {
      case Roles.PARENT:
        return "/parent/change-password";

      case Roles.DIRECTEUR:
        return "/directeur/change-password";

      case Roles.ADMIN_TENANT:
        return "/tenant/change-password";

      case Roles.ENSEIGNANT:
        return "/enseignant/change-password";

      case Roles.ADMIN_SAAS:
        return "/saas/change-password";

      case Roles.ADMIN_IEF:
        return "/saas/change-password";

      case Roles.ADMIN_NATIONAL:
        return "/national/change-password";

      default:
        return "/login";
    }
  }

  // 🔽 Redirection normale par rôle
  switch (role) {
    case Roles.ADMIN_NATIONAL:
      return "/national/dashboard";

    case Roles.ADMIN_ACADEMIE:
      return "/academie/dashboard";

    case Roles.ADMIN_IEF:
      return "/ief/dashboard";

    case Roles.ADMIN_SAAS:
      return "/saas/tenants";

    case Roles.ADMIN_TENANT:
      return "/tenant/dashboard";

    case Roles.DIRECTEUR:
      return "/directeur/dashboard";

    case Roles.ENSEIGNANT:
      return "/enseignant/dashboard";

    case Roles.PARENT:
      return "/parent/dashboard";

    default:
      return "/login";
  }
}
