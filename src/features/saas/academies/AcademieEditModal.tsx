// src/features/saas/academies/AcademieEditModal.tsx

import { useState } from "react";
import { updateAcademie } from "../../../api/academies";
import type { Academie } from "../../../api/academies";

export default function AcademieEditModal({
  academie,
  onClose,
  onSaved,
}: {
  academie: Academie;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState({
    nom: academie.nom,
    code: academie.code,
    region: academie.region,
    actif: academie.actif,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateAcademie(academie.id, form);

    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl p-6 w-[450px] space-y-4 shadow-lg"
      >
        <h2 className="text-lg font-semibold">
          Modifier l’académie
        </h2>

        <input
          className="w-full border p-2 rounded"
          value={form.nom}
          onChange={(e) =>
            setForm({ ...form, nom: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          value={form.code}
          onChange={(e) =>
            setForm({ ...form, code: e.target.value })
          }
        />

        <input
          className="w-full border p-2 rounded"
          value={form.region}
          onChange={(e) =>
            setForm({ ...form, region: e.target.value })
          }
        />

        <select
          className="w-full border p-2 rounded"
          value={form.actif ? "true" : "false"}
          onChange={(e) =>
            setForm({
              ...form,
              actif: e.target.value === "true",
            })
          }
        >
          <option value="true">Actif</option>
          <option value="false">Inactif</option>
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
            Enregistrer
          </button>
        </div>
      </form>
    </div>
  );
}