import { Outlet, Link, useLocation } from "react-router-dom";

export default function AdminTenantLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-gray-100">

      <aside className="w-64 bg-[#0f172a] text-white p-4">

        <nav className="space-y-1">
          {[
            { path: "/tenant", label: "Dashboard" },
            { path: "/tenant/users", label: "Utilisateurs" },
            { path: "/tenant/classes", label: "Classes" },
            { path: "/tenant/eleves", label: "Élèves" },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`block px-3 py-2 rounded-lg ${
                location.pathname.startsWith(item.path)
                  ? "bg-[#2179fd]"
                  : "text-gray-300 hover:bg-[#1e293b]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

      </aside>

      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}