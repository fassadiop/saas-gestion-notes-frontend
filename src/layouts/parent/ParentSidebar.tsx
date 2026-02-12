// src/layouts/parent/ParentSidebar.tsx
import { NavLink } from "react-router-dom";

export default function ParentSidebar() {
  return (
    <aside className="w-64 bg-blue-900 text-white min-h-screen">
      <div className="p-4 font-bold text-lg border-b border-blue-700">
        Espace Parent
      </div>

      <nav className="p-4 space-y-2">
        <NavLink
          to="/parent/bulletins"
          className={({ isActive }) =>
            `block px-3 py-2 rounded ${
              isActive ? "bg-blue-700" : "hover:bg-blue-800"
            }`
          }
        >
          📄 Bulletins
        </NavLink>

        <NavLink
          to="/parent/change-password"
          className={({ isActive }) =>
            `block px-3 py-2 rounded ${
              isActive ? "bg-blue-700" : "hover:bg-blue-800"
            }`
          }
        >
          🔐 Changer mot de passe
        </NavLink>
      </nav>
    </aside>
  );
}
