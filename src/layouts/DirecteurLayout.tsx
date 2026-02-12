import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function DirecteurLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-4 py-2 rounded font-medium ${
      isActive
        ? "bg-blue-600 text-white"
        : "hover:bg-gray-100 text-gray-700"
    }`;

  return (
    <div className="flex h-screen bg-gray-100">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r">
        <div className="h-16 flex items-center px-6 font-bold text-lg border-b">
          🎓 Directeur
        </div>

        <nav className="p-4 space-y-2 text-sm">
          <NavLink to="/directeur/dashboard" className={linkClass}>
            📊 Tableau de bord
          </NavLink>

          <NavLink to="/directeur/matieres" className={linkClass}>
            📘 Matières
          </NavLink>

          <NavLink to="/directeur/classes" className={linkClass}>
            🧩 Classes
          </NavLink>

          <NavLink to="/directeur/eleves" className={linkClass}>
            👨‍👩‍👧 Élèves
          </NavLink>

          <NavLink to="/directeur/baremes" className={linkClass}>
            📐 Barèmes
          </NavLink>

          {/* ✅ NOUVEAU : PARENTS */}
          <NavLink to="parents/" className={linkClass}>
            👨‍👩‍👧 Parents
          </NavLink>
        </nav>
      </aside>

      {/* CONTENU */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
          <div className="font-semibold text-gray-700">
            Gestion des bulletins
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">
              {user?.username}
            </span>

            <button
              onClick={handleLogout}
              className="text-sm px-3 py-1 bg-red-500 text-white rounded"
            >
              Déconnexion
            </button>
          </div>
        </header>

        {/* MAIN */}
        <main className="flex-1 overflow-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
