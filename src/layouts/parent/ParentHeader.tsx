// src/layouts/parent/ParentHeader.tsx
import { useAuth } from "../../auth/AuthContext";

export default function ParentHeader() {
  const { user, logout } = useAuth();

  return (
    <header className="h-14 bg-white border-b flex items-center justify-between px-6">
      <div className="font-semibold">
        Bienvenue, {user?.username}
      </div>

      <button
        onClick={logout}
        className="text-sm text-red-600 hover:underline"
      >
        Déconnexion
      </button>
    </header>
  );
}
