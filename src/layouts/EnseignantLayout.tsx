import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import {
  LayoutDashboard,
  GraduationCap,
  FileText,
  Edit,
  LogOut,
} from "lucide-react";

export default function EnseignantLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
      isActive
        ? "bg-[#2179fd] text-white"
        : "text-gray-300 hover:bg-[#1e293b]"
    }`;

  const pageTitles: Record<string, string> = {
    "/enseignant/dashboard": "Tableau de bord",
    "/enseignant/classes": "Mes classes",
    "/enseignant/saisie-notes": "Saisie des notes",
    "/enseignant/bulletins": "Mes bulletins",
  };

  const getPageTitle = () => {
    return pageTitles[location.pathname] || "Espace Enseignant";
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col">

        {/* LOGO */}
        <div className="h-16 flex items-center px-6 font-bold text-lg border-b">
          👨‍🏫 Enseignant
        </div>

        {/* MENU */}
        <nav className="p-4 space-y-2 flex-1">

          <NavLink to="/enseignant/dashboard" className={linkClass}>
            <LayoutDashboard size={16} />
            Tableau de bord
          </NavLink>

          <NavLink to="/enseignant/classes" className={linkClass}>
            <GraduationCap size={16} />
            Mes classes
          </NavLink>

          <NavLink to="/enseignant/eleves" className={linkClass}>
            <Edit size={16} />
            Saisie des notes
          </NavLink>

          <NavLink to="/enseignant/bulletins" className={linkClass}>
            <FileText size={16} />
            Bulletins
          </NavLink>

        </nav>

        {/* FOOTER USER */}
        <div className="p-4 border-t">
          <div className="text-sm text-gray-400 mb-2">
            {user?.username}
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm px-3 py-2 bg-red-500 text-white rounded w-full justify-center hover:bg-red-600 transition"
          >
            <LogOut size={14} />
            Déconnexion
          </button>
        </div>

      </aside>

      {/* CONTENU */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">

          <div className="text-lg font-semibold text-gray-800">
            {getPageTitle()}
          </div>

          <div className="text-sm text-gray-500">
            Connecté en tant que
            <span className="ml-1 font-medium text-gray-700">
              {user?.username}
            </span>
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