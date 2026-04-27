import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Settings,
  FileText,
  Calendar,
  LogOut,
} from "lucide-react";

export default function AdminLayout() {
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
    "/tenant/dashboard": "Tableau de bord",
    "/tenant/dashboardief": "Tableau de bord IEF",
    "/tenant/personnel": "Personnel",
    "/tenant/annees": "Années scolaires",
    "/tenant/trimestres": "Trimestres",
    "/tenant/classes": "Classes",
    "/tenant/matieres": "Matières",
    "/tenant/baremes": "Barèmes",
    "/tenant/eleves": "Élèves",
    "/tenant/bulletins": "Bulletins",
  };

  const getPageTitle = () => {
    return pageTitles[location.pathname] || "Administration";
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col">

        {/* LOGO */}
        <div className="h-16 flex items-center px-6 font-bold text-lg border-b">
          ⚙️ Admin SaaS
        </div>

        {/* MENU */}
        <nav className="p-4 space-y-2 flex-1">

          <NavLink to="/tenant/dashboard" className={linkClass}>
            <LayoutDashboard size={16} />
            Tableau de bord
          </NavLink>

          <NavLink to="/tenant/personnel" className={linkClass}>
            <Users size={16} />
            Personnel
          </NavLink>

          <NavLink to="/tenant/annees" className={linkClass}>
            <Calendar size={16} />
            Années scolaires
          </NavLink>

          <NavLink to="/tenant/trimestres" className={linkClass}>
            <Calendar size={16} />
            Trimestres
          </NavLink>

          <NavLink to="/tenant/classes" className={linkClass}>
            <GraduationCap size={16} />
            Classes
          </NavLink>

          <NavLink to="/tenant/matieres" className={linkClass}>
            <BookOpen size={16} />
            Matières
          </NavLink>

          <NavLink to="/tenant/baremes" className={linkClass}>
            <Settings size={16} />
            Barèmes
          </NavLink>

          <NavLink to="/tenant/eleves" className={linkClass}>
            <Users size={16} />
            Élèves
          </NavLink>

          <NavLink to="/tenant/bulletins" className={linkClass}>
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