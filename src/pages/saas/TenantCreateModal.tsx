// src/features/saas/tenants/TenantCreateModal.tsx

import { useEffect, useState } from "react";
import { createTenant } from "../../api/tenants";
import { getAcademies } from "../../api/academies";
import { getInspections } from "../../api/inspections";

type TenantForm = {
  nom: string;
  code: string;
  localisation: string;
  type: "PUBLIC" | "PRIVE";
  academie: string;
  inspection: string;
  actif: boolean;
};

export default function TenantCreateModal({
  onClose,
  onCreated,
}: {
  onClose: () => void;
  onCreated: () => void;
}) {
  const [academies, setAcademies] = useState<any[]>([]);
  const [inspections, setInspections] = useState<any[]>([]);

  const [form, setForm] = useState<TenantForm>({
    nom: "",
    code: "",
    localisation: "",
    type: "PUBLIC",
    academie: "",
    inspection: "",
    actif: true,
  });

  useEffect(() => {
    getAcademies().then(setAcademies);
  }, []);

  useEffect(() => {
    if (form.academie) {
      getInspections(Number(form.academie)).then(setInspections);
    }
  }, [form.academie]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await createTenant({
      ...form,
      academie: Number(form.academie),
      inspection: Number(form.inspection),
    });

    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <form className="bg-white p-6 rounded-2xl w-[500px] space-y-4 shadow-lg" onSubmit={handleSubmit}>
        
        <h2 className="text-lg font-semibold">Nouvel établissement</h2>

        <input
          className="w-full border p-2 rounded"
          placeholder="Nom"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Code"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />

        <input
          className="w-full border p-2 rounded"
          placeholder="Localisation"
          value={form.localisation}
          onChange={(e) => setForm({ ...form, localisation: e.target.value })}
        />

        <select
            className="w-full border p-2 rounded"
            value={form.type}
            onChange={(e) =>
                setForm({
                ...form,
                type: e.target.value as "PUBLIC" | "PRIVE", // 🔥 FIX
                })
            }
            >
            <option value="PUBLIC">Public</option>
            <option value="PRIVE">Privé</option>
        </select>

        {/* Académie */}
        <select
          className="w-full border p-2 rounded"
          value={form.academie}
          onChange={(e) =>
            setForm({ ...form, academie: e.target.value, inspection: "" })
          }
        >
          <option value="">Académie</option>
          {academies.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nom}
            </option>
          ))}
        </select>

        {/* Inspection */}
        <select
          className="w-full border p-2 rounded"
          value={form.inspection}
          onChange={(e) =>
            setForm({ ...form, inspection: e.target.value })
          }
          disabled={!form.academie}
        >
          <option value="">Inspection</option>
          {inspections.map((i) => (
            <option key={i.id} value={i.id}>
              {i.nom}
            </option>
          ))}
        </select>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="border px-4 py-2 rounded"
          >
            Annuler
          </button>

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Créer
          </button>
        </div>
      </form>
    </div>
  );
}