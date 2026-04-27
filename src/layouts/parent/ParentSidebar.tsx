// src/layouts/parent/ParentSidebar.tsx


import { NavLink } from "react-router-dom";

export default function ParentSidebar() {
  return (
    <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white min-h-screen flex flex-col shadow-xl">

      {/* HEADER */}
      <div className="p-5 border-b border-blue-700">
        <h1 className="text-xl font-bold tracking-wide">
          🎓 Espace Parent
        </h1>
        <p className="text-xs text-blue-200 mt-1">
          Suivi scolaire
        </p>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 p-4 space-y-2">

        {/* DASHBOARD */}
        <SidebarLink to="/parent/dashboard" icon="📊" label="Dashboard" />

        {/* BULLETINS */}
        <SidebarLink to="/parent/bulletins" icon="📄" label="Bulletins" />

        {/* DOCUMENTS */}
        <SidebarLink to="/parent/documents" icon="📁" label="Documents" />

      </nav>

      {/* FOOTER */}
      <div className="p-4 border-t border-blue-700 space-y-2">

        <SidebarLink
          to="/parent/change-password"
          icon="🔐"
          label="Mot de passe"
        />

      </div>
    </aside>
  );
}

/* ========================= */
/* COMPONENT LINK */
/* ========================= */

function SidebarLink({
  to,
  icon,
  label,
}: {
  to: string;
  icon: string;
  label: string;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `
        flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium
        transition-all duration-200

        ${
          isActive
            ? "bg-white text-blue-900 shadow-md"
            : "text-blue-100 hover:bg-blue-700 hover:text-white"
        }
        `
      }
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}