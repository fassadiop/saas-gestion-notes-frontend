// src/layouts/NationalLayout.tsx

import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import {
  LayoutDashboard,
  Building2,
  BarChart3,
  AlertTriangle,
  LogOut,
} from "lucide-react";

export default function NationalLayout() {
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

  // 🔥 TITRE DYNAMIQUE
  const getPageTitle = () => {
    if (location.pathname.includes("dashboard")) return "Dashboard Ministère";
    if (location.pathname.includes("academies")) return "Académies";
    if (location.pathname.includes("stats")) return "Statistiques nationales";
    if (location.pathname.includes("anomalies")) return "Anomalies nationales";
    return "Ministère";
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col">

        {/* LOGO */}
        <div className="h-16 flex items-center px-6 font-bold text-lg border-b">
          🏛️ Ministère
        </div>

        {/* MENU */}
        <nav className="p-4 space-y-2 flex-1">

          <NavLink to="/national/dashboard" className={linkClass}>
            <LayoutDashboard size={16} />
            Dashboard
          </NavLink>

          <NavLink to="/national/academies" className={linkClass}>
            <Building2 size={16} />
            Académies
          </NavLink>

          <NavLink to="/national/stats" className={linkClass}>
            <BarChart3 size={16} />
            Statistiques
          </NavLink>

          <NavLink to="/national/anomalies" className={linkClass}>
            <AlertTriangle size={16} />
            Anomalies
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