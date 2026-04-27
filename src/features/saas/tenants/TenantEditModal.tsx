// src/features/saas/tenants/TenantEditModal.tsx

import { useEffect, useState } from "react";
import type { Tenant } from "../../../api/tenants";
import { updateTenant } from "../../../services/tenant.api";

import { getAcademies } from "../../../api/academies";
import { getInspections } from "../../../api/inspections";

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

  const [academie, setAcademie] = useState<any>(
    tenant.academie ?? ""
  );
  const [inspection, setInspection] = useState<any>(
    tenant.inspection ?? ""
  );

  const [academies, setAcademies] = useState<any[]>([]);
  const [inspections, setInspections] = useState<any[]>([]);

  // 🔁 Charger académies
  useEffect(() => {
    getAcademies().then(setAcademies);
  }, []);

  // 🔁 Charger inspections selon académie
  useEffect(() => {
    if (academie) {
      getInspections(Number(academie)).then(setInspections);
    } else {
      setInspections([]);
    }
  }, [academie]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateTenant(tenant.id, {
      nom,
      code,
      localisation,
      academie: academie ? Number(academie) : null,
      inspection: inspection ? Number(inspection) : null,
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

          {/* NOM */}
          <input
            className="w-full border p-2 rounded"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Nom"
          />

          {/* CODE */}
          <input
            className="w-full border p-2 rounded"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Code"
          />

          {/* LOCALISATION */}
          <input
            className="w-full border p-2 rounded"
            value={localisation}
            onChange={(e) => setLocalisation(e.target.value)}
            placeholder="Localisation"
          />

          {/* ACADÉMIE */}
          <select
            className="w-full border p-2 rounded"
            value={academie || ""}
            onChange={(e) => {
              setAcademie(e.target.value);
              setInspection(""); // reset inspection
            }}
          >
            <option value="">Choisir une académie</option>
            {academies.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nom}
              </option>
            ))}
          </select>

          {/* INSPECTION */}
          <select
            className="w-full border p-2 rounded"
            value={inspection || ""}
            onChange={(e) => setInspection(e.target.value)}
            disabled={!academie}
          >
            <option value="">Choisir une inspection</option>
            {inspections.map((i) => (
              <option key={i.id} value={i.id}>
                {i.nom}
              </option>
            ))}
          </select>

          {/* ACTIONS */}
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