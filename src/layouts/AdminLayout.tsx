import { Outlet, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function AdminLayout() {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white">
        <div className="p-4 font-bold text-lg border-b border-gray-700">
          Admin Établissement
        </div>
        <nav className="p-4 space-y-2">
            <Link to="/tenant/dashboard" className="block hover:text-blue-300">
                Tableau de bord
            </Link>
            <Link to="/tenant/personnel" className="block hover:text-blue-300">
                Personnel
            </Link>
            <Link to="/tenant/annees" className="block hover:text-blue-300">
                Années scolaires
            </Link>
            <Link to="/tenant/classes" className="block hover:text-blue-300">
                Classes
            </Link>
            <Link to="/tenant/matieres" className="block hover:text-blue-300">
                Matières
            </Link>
            <Link to="/tenant/baremes" className="block hover:text-blue-300">
                Barèmes
            </Link>
            <Link to="/tenant/eleves" className="block hover:text-blue-300">
                Élèves
            </Link>
            <Link to="/tenant/bulletins" className="block hover:text-blue-300">
                Bulletins
            </Link>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 bg-gray-100">
        <header className="flex justify-between items-center p-4 bg-white shadow">
          <span className="font-semibold">Administration</span>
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
