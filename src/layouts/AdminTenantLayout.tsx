import { Outlet, Link } from "react-router-dom";

export default function AdminTenantLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white p-4">
        <nav className="space-y-2">
          <Link to="/tenant" className="block hover:underline">
            Dashboard
          </Link>
          <Link to="/tenant/users" className="block hover:underline">
            Utilisateurs
          </Link>
          <Link to="/tenant/classes" className="block hover:underline">
            Classes
          </Link>
          <Link to="/tenant/eleves" className="block hover:underline">
            Élèves
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}
