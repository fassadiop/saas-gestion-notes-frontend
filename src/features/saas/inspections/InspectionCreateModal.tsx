// src/features/saas/inspections/InspectionCreateModal.tsx

import { useEffect, useState } from "react";
import { createInspection } from "../../../api/inspections";
import { getAcademies } from "../../../api/academies";

export default function InspectionCreateModal({ onClose, onCreated }: any) {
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

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await createInspection({
      ...form,
      academie: Number(form.academie),
    });

    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded w-[400px] space-y-4"
      >
        <h2 className="text-lg font-bold">Ajouter une inspection</h2>

        <input
          placeholder="Nom"
          className="w-full border p-2"
          value={form.nom}
          onChange={(e) => setForm({ ...form, nom: e.target.value })}
          required
        />

        <input
          placeholder="Code"
          className="w-full border p-2"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
          required
        />

        <input
          placeholder="Département"
          className="w-full border p-2"
          value={form.departement}
          onChange={(e) =>
            setForm({ ...form, departement: e.target.value })
          }
          required
        />

        <select
          className="w-full border p-2"
          value={form.academie}
          onChange={(e) =>
            setForm({ ...form, academie: e.target.value })
          }
          required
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

          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Créer
          </button>
        </div>
      </form>
    </div>
  );
}