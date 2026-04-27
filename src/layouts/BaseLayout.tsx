// src/layouts/BaseLayout.tsx

import { Outlet } from "react-router-dom";

export default function BaseLayout({
  sidebar,
  header,
}: {
  sidebar: React.ReactNode;
  header: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-gray-100">

      {/* SIDEBAR */}
      {sidebar}

      {/* MAIN */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        {header}

        {/* CONTENT */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}