// src/features/saas/inspections/InspectionEditModal.tsx

import { useEffect, useState } from "react";
import { updateInspection } from "../../../api/inspections";
import { getAcademies } from "../../../api/academies";

export default function InspectionEditModal({
  inspection,
  onClose,
  onSaved,
}: any) {
  const [form, setForm] = useState({
    nom: "",
    code: "",
    departement: "",
    academie: "",
  });

  const [academies, setAcademies] = useState<any[]>([]);

  useEffect(() => {
    getAcademies().then(setAcademies);
  }, []);

  useEffect(() => {
    if (inspection) {
      setForm({
        nom: inspection.nom,
        code: inspection.code,
        departement: inspection.departement,
        academie: inspection.academie || "",
      });
    }
  }, [inspection]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await updateInspection(inspection.id, {
      ...form,
      academie: Number(form.academie),
    });

    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <form className="bg-white p-6 rounded w-[400px] space-y-4" onSubmit={handleSubmit}>
        <h2 className="text-lg font-bold">Modifier inspection</h2>

        <input
          className="w-full border p-2"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
        />

        <input
          className="w-full border p-2"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />

        <input
          className="w-full border p-2"
          value={form.departement}
          onChange={(e) =>
            setForm({ ...form, departement: e.target.value })
          }
        />

        <select
          className="w-full border p-2"
          value={form.academie}
          onChange={(e) =>
            setForm({ ...form, academie: e.target.value })
          }
        >
          <option value="">Choisir une académie</option>
          {academies.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nom}
            </option>
          ))}
        </select>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose}>
            Annuler
          </button>

          <button className="bg-green-600 text-white px-4 py-2 rounded">
            Sauvegarder
          </button>
        </div>
      </form>
    </div>
  );
}