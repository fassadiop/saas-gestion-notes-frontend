import logo from "../assets/images/logo.png";
import { COLORS } from "./theme/colors";
import { NavLink } from "react-router-dom";

export default function AppSidebar() {
  return (
    <div className="w-64 h-screen bg-white border-r flex flex-col">

      {/* LOGO */}
      <div className="flex flex-col items-center py-6 border-b">
        <img src={logo} alt="logo" className="w-16 mb-2" />
        <h1 className="text-sm font-bold text-center" style={{ color: COLORS.primary }}>
          GESTION DES NOTES
        </h1>
        <span className="text-xs text-gray-500">ELEMENTAIRES</span>
      </div>

      {/* MENU */}
      <nav className="flex-1 p-3 space-y-2">
        <SidebarItem to="/dashboard" label="Tableau de bord" />
        <SidebarItem to="/eleves" label="Élèves" />
        <SidebarItem to="/classes" label="Classes" />
        <SidebarItem to="/matieres" label="Matières" />
        <SidebarItem to="/notes" label="Notes" />
        <SidebarItem to="/bulletins" label="Bulletins" />
      </nav>

      {/* FOOTER */}
      <div className="p-3 border-t text-sm text-gray-500">
        Déconnexion
      </div>
    </div>
  );
}

function SidebarItem({ to, label }: any) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `block px-3 py-2 rounded-lg text-sm ${
          isActive
            ? "text-white"
            : "text-gray-600 hover:bg-gray-100"
        }`
      }
      style={({ isActive }) =>
        isActive ? { backgroundColor: COLORS.primary } : {}
      }
    >
      {label}
    </NavLink>
  );
}