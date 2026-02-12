//src/auth/RequireAuth.tsx

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";
import type { Role } from "../types/user";

interface RequireAuthProps {
  allowedRoles: Role[];
}

export default function RequireAuth({ allowedRoles }: RequireAuthProps) {
  const { user, loading } = useAuth();

  // ⏳ Attendre la résolution de l'auth
  if (loading) {
    return null; // ou spinner
  }

  // 🚫 Non connecté
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🔐 Rôle non autorisé
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

