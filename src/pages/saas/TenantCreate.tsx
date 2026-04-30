import { useState } from "react";
import { createTenant } from "../../api/tenants";
import { useNavigate } from "react-router-dom";

export default function TenantCreate() {
  const [form, setForm] = useState({
    nom: "",
    code: "",
    localisation: "",
    actif: true,
  });

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createTenant({
      ...form,
      type: "PUBLIC",
    });
    navigate("/saas/tenants");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md bg-white p-6 shadow rounded">
      <h1 className="text-lg font-bold mb-4">Nouvel établissement</h1>

      <input
        className="w-full p-2 mb-3 border rounded"
        placeholder="Nom"
        value={form.nom}
        onChange={(e) => setForm({ ...form, nom: e.target.value })}
      />

      <input
        className="w-full p-2 mb-3 border rounded"
        placeholder="Code"
        value={form.code}
        onChange={(e) => setForm({ ...form, code: e.target.value })}
      />

      <input
        className="w-full p-2 mb-3 border rounded"
        placeholder="Localisation"
        value={form.localisation}
        onChange={(e) => setForm({ ...form, localisation: e.target.value })}
      />

      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Créer
      </button>
    </form>
  );
}
