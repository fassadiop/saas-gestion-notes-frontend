import { useEffect, useState } from "react";
import {
  updateAdminTenant,
  type AdminTenant,
} from "../../../services/adminTenant.api";
import { getTenants } from "../../../services/tenant.api";

interface Tenant {
  id: number;
  nom: string;
}

interface Props {
  admin: AdminTenant;
  onClose: () => void;
  onSaved: () => void;
}

export default function AdminTenantEditModal({
  admin,
  onClose,
  onSaved,
}: Props) {
  const [username, setUsername] = useState(admin.username);
  const [email, setEmail] = useState(admin.email);
  const [tenantId, setTenantId] = useState<number>(admin.tenant);
  const [tenants, setTenants] = useState<Tenant[]>([]);

  useEffect(() => {
  getTenants().then(setTenants);
}, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateAdminTenant(admin.id, {
      username,
      email,
      tenant: tenantId,
    });

    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[420px] space-y-4">
        <h2 className="text-lg font-semibold">
          Modifier l’administrateur
        </h2>

        <form onSubmit={onSubmit} className="space-y-3">
          <input
            className="w-full border p-2 rounded"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Nom d’utilisateur"
          />

          <input
            className="w-full border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />

          {/* SELECT TENANT */}
          <select
            className="w-full border p-2 rounded"
            value={tenantId}
            onChange={(e) => setTenantId(Number(e.target.value))}
          >
            <option value="">-- Établissement --</option>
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
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
