// src/pages/saas/UserScopesPage.tsx

import { useEffect, useState } from "react";
import api from "../../api/axios";

const UserScopesPage = () => {
  const [scopes, setScopes] = useState([]);

  useEffect(() => {
    api.get("/user-scopes/").then((res) => setScopes(res.data));
  }, []);

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-lg font-semibold mb-4">
        Affectations utilisateurs
      </h2>

      <table className="w-full text-sm">
        <thead>
          <tr>
            <th>User</th>
            <th>Inspection</th>
            <th>Académie</th>
            <th>Actif</th>
          </tr>
        </thead>

        <tbody>
          {scopes.map((s: any) => (
            <tr key={s.id} className="border-t">
              <td>{s.user}</td>
              <td>{s.inspection || "-"}</td>
              <td>{s.academie || "-"}</td>
              <td>{s.actif ? "✔" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserScopesPage;