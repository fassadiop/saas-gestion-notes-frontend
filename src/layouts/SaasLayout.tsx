import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { menusByRole } from "../rbac/menu";
import type { MenuItem } from "../rbac/menu";

export default function SaasLayout() {
  const { user, logout } = useAuth();

  const menu: MenuItem[] = user
    ? menusByRole[user.role] ?? []
    : [];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white">
        <div className="p-4 font-bold text-lg border-b border-gray-700">
          Admin SaaS
        </div>

        <nav className="p-4 space-y-2">
          {menu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="block px-2 py-1 rounded hover:bg-gray-700 hover:text-blue-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 bg-gray-100">
        <header className="flex justify-between items-center p-4 bg-white shadow">
          <span className="font-semibold">
            Gestion des établissements
          </span>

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
