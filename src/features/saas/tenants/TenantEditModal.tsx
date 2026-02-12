// src/features/saas/tenants/TenantEditModal.tsx

import { useState } from "react";
import type { Tenant } from "../../../api/tenants";
import { updateTenant } from "../../../services/tenant.api";

interface Props {
  tenant: Tenant;
  onClose: () => void;
  onSaved: () => void;
}

export default function TenantEditModal({
  tenant,
  onClose,
  onSaved,
}: Props) {
  const [nom, setNom] = useState(tenant.nom);
  const [code, setCode] = useState(tenant.code);
  const [localisation, setLocalisation] = useState(
    tenant.localisation ?? ""
  );

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateTenant(tenant.id, {
      nom,
      code,
      localisation,
    });
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[400px] space-y-4">
        <h2 className="text-lg font-semibold">
          Modifier l’établissement
        </h2>

        <form onSubmit={onSubmit} className="space-y-3">
          <input
            className="w-full border p-2 rounded"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Nom"
          />

          <input
            className="w-full border p-2 rounded"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Code"
          />

          <input
            className="w-full border p-2 rounded"
            value={localisation}
            onChange={(e) => setLocalisation(e.target.value)}
            placeholder="Localisation"
          />

          <div className="flex justify-end gap-2">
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
