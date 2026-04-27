import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  GraduationCap,
  Settings,
  FileText,
  LogOut,
} from "lucide-react";

export default function DirecteurLayout() {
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

  const getPageTitle = () => {
    if (location.pathname.includes("dashboard")) return "Tableau de bord";
    if (location.pathname.includes("bulletins")) return "Gestion des bulletins";
    if (location.pathname.includes("inscriptions")) return "Gestion des inscriptions";
    if (location.pathname.includes("classes")) return "Classes";
    if (location.pathname.includes("eleves")) return "Élèves";
    if (location.pathname.includes("matieres")) return "Matières";
    if (location.pathname.includes("baremes")) return "Barèmes";
    if (location.pathname.includes("parents")) return "Parents";
    if (location.pathname.includes("parametrage")) return "Paramètrage";
    return "Espace Directeur";
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col">

        {/* LOGO */}
        <div className="h-16 flex items-center px-6 font-bold text-lg border-b">
          🎓 School SaaS
        </div>

        {/* MENU */}
        <nav className="p-4 space-y-2 flex-1">

          <NavLink to="/directeur/dashboard" className={linkClass}>
            <LayoutDashboard size={16} />
            Tableau de bord
          </NavLink>

          <NavLink to="/directeur/inscriptions" className={linkClass}>
            <FileText size={16} />
            Inscription
          </NavLink>

          <NavLink to="/directeur/bulletins" className={linkClass}>
            <FileText size={16} />
            Bulletins
          </NavLink>

          <NavLink to="/directeur/classes" className={linkClass}>
            <GraduationCap size={16} />
            Classes
          </NavLink>

          <NavLink to="/directeur/eleves" className={linkClass}>
            <Users size={16} />
            Élèves
          </NavLink>

          <NavLink to="/directeur/matieres" className={linkClass}>
            <BookOpen size={16} />
            Matières
          </NavLink>

          <NavLink to="/directeur/baremes" className={linkClass}>
            <Settings size={16} />
            Barèmes
          </NavLink>

          <NavLink to="/directeur/parents" className={linkClass}>
            <Users size={16} />
            Parents
          </NavLink>

          <NavLink to="/directeur/parametres-ecole" className={linkClass}>
            <Users size={16} />
            Paramètrage
          </NavLink>

          <NavLink to="/directeur/documents" className={linkClass}>
            <FileText size={16} />
            Documents élèves
          </NavLink>

        </nav>

        {/* FOOTER USER */}
        <div className="p-4 border-t">
          <div className="text-sm text-gray-600 mb-2">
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

          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-500">
              Bienvenue
              <span className="ml-1 font-medium text-gray-700">
                {user?.username}
              </span>
            </div>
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