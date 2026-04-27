import { NavLink, Outlet, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { menusByRole } from "../rbac/menu";
import { LogOut } from "lucide-react";

export default function SaasLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const menu = user ? menusByRole[user.role] ?? [] : [];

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
    const current = menu.find((item) =>
      location.pathname.startsWith(item.path)
    );
    return current?.label || "SaaS Éducation";
  };

  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col">

        <div className="h-16 flex items-center px-6 font-bold text-lg border-b">
          🧠 SaaS Éducation
        </div>

        <nav className="p-4 space-y-2 flex-1">
          {menu.map((item) => (
            <NavLink key={item.path} to={item.path} className={linkClass}>
              {/* OPTION: item.icon */}
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* USER */}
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

      {/* CONTENT */}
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