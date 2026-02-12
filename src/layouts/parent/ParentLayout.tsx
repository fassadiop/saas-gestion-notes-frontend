// src/layouts/parent/ParentLayout.tsx
import { Outlet } from "react-router-dom";
import ParentSidebar from "./ParentSidebar";
import ParentHeader from "./ParentHeader";

export default function ParentLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <ParentSidebar />

      <div className="flex-1 flex flex-col">
        <ParentHeader />

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
