// src/layouts/parent/ParentHeader.tsx

import { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import { getUnreadCount } from "../../api/notifications";

export default function ParentHeader() {
  const { user, logout } = useAuth();
  const [count, setCount] = useState(0);
  const [openNotif, setOpenNotif] = useState(false);

  /* =========================
     LOAD NOTIFICATIONS COUNT
  ========================= */
  useEffect(() => {
    loadCount();
    const interval = setInterval(loadCount, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadCount = async () => {
    try {
      const res = await getUnreadCount();
      setCount(res.unread_count);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">

      {/* LEFT */}
      <div>
        <p className="text-xs text-gray-400">Tableau de bord</p>
        <h1 className="text-lg font-semibold text-gray-800">
          👋 Bonjour, {user?.first_name}
        </h1>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">

        {/* 🔔 NOTIFICATIONS */}
        <div className="relative">
          <button
            onClick={() => setOpenNotif(!openNotif)}
            className="relative p-2 rounded-full hover:bg-gray-100 transition"
          >
            🔔

            {count > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-pulse">
                {count}
              </span>
            )}
          </button>

          {/* DROPDOWN */}
          {openNotif && (
            <div className="absolute right-0 mt-2 w-72 bg-white border rounded-xl shadow-lg z-50">

              <div className="p-3 border-b text-sm font-semibold">
                Notifications
              </div>

              <div className="max-h-64 overflow-y-auto">
                {count === 0 ? (
                  <p className="p-4 text-sm text-gray-500">
                    Aucune notification
                  </p>
                ) : (
                  <p className="p-4 text-sm text-gray-500">
                    {count} nouvelle(s) notification(s)
                  </p>
                )}
              </div>

              <div className="p-2 border-t text-center">
                <button className="text-sm text-blue-600 hover:underline">
                  Voir tout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* USER CARD */}
        <div className="flex items-center gap-3 bg-gray-50 px-3 py-2 rounded-xl border">

          {/* AVATAR */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center font-bold shadow">
            {user?.first_name?.charAt(0)}
          </div>

          {/* INFOS */}
          <div className="leading-tight">
            <p className="text-sm font-semibold text-gray-800">
              {user?.first_name} {user?.last_name}
            </p>
            <p className="text-xs text-gray-500">
              Parent
            </p>
          </div>

        </div>

        {/* LOGOUT */}
        <button
          onClick={logout}
          className="px-3 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition shadow-sm"
        >
          Déconnexion
        </button>

      </div>
    </header>
  );
}