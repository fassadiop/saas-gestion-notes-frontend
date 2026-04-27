// src/features/saas/adminTenants/AdminTenantCreateModal.tsx

import { useEffect, useState } from "react";
import { createAdminTenant } from "../../../services/adminTenant.api";
import { getTenants } from "../../../services/tenant.api";

interface Tenant {
  id: number;
  nom: string;
}

interface Props {
  onClose: () => void;
  onCreated: () => void;
}

export default function AdminTenantCreateModal({
  onClose,
  onCreated,
}: Props) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tenantId, setTenantId] = useState<number | "">("");
  const [tenants, setTenants] = useState<Tenant[]>([]);

  useEffect(() => {
    getTenants().then((res: any) => {
      if (Array.isArray(res)) {
        setTenants(res);
      } else {
        setTenants(res.results || []);
      }
    });
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (tenantId === "" || tenantId === 0) {
        alert("Veuillez sélectionner un établissement");
        return;
    }

    try {
      await createAdminTenant({
        username,
        email,
        password,
        role: "ADMIN_TENANT",
        tenant_id: tenantId,
      });

      onCreated();
      onClose();

    } catch (error: any) {
      console.error(error);
      alert("Erreur lors de la création");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[420px] space-y-4">
        <h2 className="text-lg font-semibold">
          Ajouter un administrateur d’établissement
        </h2>

        <form onSubmit={onSubmit} className="space-y-3">
          <input
            className="w-full border p-2 rounded"
            placeholder="Nom d’utilisateur"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            className="w-full border p-2 rounded"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="w-full border p-2 rounded"
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <select
            className="w-full border p-2 rounded"
            value={tenantId}
            onChange={(e) => {
              const value = e.target.value;
              setTenantId(value ? Number(value) : "");
            }}
            required
          >
            <option value="">
              -- Sélectionner un établissement --
            </option>
            {tenants.map((t) => (
              <option key={t.id} value={t.id}>
                {t.nom}
              </option>
            ))}
          </select>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="px-3 py-1 border rounded"
              onClick={onClose}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
