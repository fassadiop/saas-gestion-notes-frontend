// features/saas/academies/AcademieCreateModal.tsx

import { useState } from "react";
import { createAcademie } from "../../../api/academies";

export default function AcademieCreateModal({ onClose, onCreated }: any) {
  const [form, setForm] = useState({
    nom: "",
    code: "",
    region: "",
    actif: true,
  });

  const submit = async (e: any) => {
    e.preventDefault();
    await createAcademie(form);
    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex justify-center items-center">
      <form onSubmit={submit} className="bg-white p-6 rounded-xl w-[400px] space-y-3">
        <h2>Nouvelle académie</h2>

        <input placeholder="Nom" onChange={(e) => setForm({...form, nom: e.target.value})} />
        <input placeholder="Code" onChange={(e) => setForm({...form, code: e.target.value})} />
        <input placeholder="Région" onChange={(e) => setForm({...form, region: e.target.value})} />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Créer
        </button>
      </form>
    </div>
  );
}