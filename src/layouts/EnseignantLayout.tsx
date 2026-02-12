import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function EnseignantLayout() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-blue-800 text-white">
        <div className="p-4 font-bold text-lg border-b border-blue-700">
          Espace Enseignant
        </div>
        <nav className="p-4 space-y-2">
          <Link
            to="/enseignant/dashboard"
            className="block hover:text-blue-200"
          >
            Tableau de bord
          </Link>
          <Link
            to="/enseignant/classes"
            className="block hover:text-blue-200"
          >
            Mes classes
          </Link>
        </nav>
      </aside>

      <main className="flex-1 bg-gray-100">
        <header className="flex justify-between items-center p-4 bg-white shadow">
          <span className="font-semibold">Enseignant</span>
          <button
            onClick={logout}
            className="text-sm text-red-600 hover:underline"
          >
            Déconnexion
          </button>
        </header>

        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
