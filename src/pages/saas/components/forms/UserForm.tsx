import { useState, useEffect } from "react";
import api from "../../../../api/axios";

const UserForm = ({ onSuccess }: any) => {
  const [inspections, setInspections] = useState<any[]>([]);
  const [academies, setAcademies] = useState<any[]>([]);

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "ADMIN_IEF",
    inspection_id: null as number | null,
    academie_id: null as number | null,
  });

  // 🔥 Charger données
  useEffect(() => {
    api.get("/inspections/")
      .then(res => setInspections(res.data.results))
      .catch(console.error);

    api.get("/academies/")
      .then(res => setAcademies(res.data.results))
      .catch(console.error);
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const payload: any = { ...form };

    // 🔥 nettoyage important
    if (!payload.inspection_id) delete payload.inspection_id;
    if (!payload.academie_id) delete payload.academie_id;

    try {
      const res = await api.post("/users/", payload);
      onSuccess(res.data.id);
    } catch (err: any) {
      console.error(err.response?.data);
      alert("Erreur création utilisateur");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow space-y-4">

      {/* USERNAME */}
      <input
        placeholder="Username"
        className="border p-2 w-full"
        onChange={(e) =>
          setForm({ ...form, username: e.target.value })
        }
      />

      {/* PASSWORD */}
      <input
        type="password"
        placeholder="Mot de passe"
        className="border p-2 w-full"
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
      />

      {/* ROLE */}
      <select
        className="border p-2 w-full"
        value={form.role}   // 🔥 OBLIGATOIRE
        onChange={(e) =>
            setForm((prev) => ({
            ...prev,
            role: e.target.value,
            inspection_id: null,
            academie_id: null,
            }))
        }
        >
        <option value="ADMIN_IEF">ADMIN_IEF</option>
        <option value="ADMIN_ACADEMIE">ADMIN_ACADEMIE</option>
        <option value="ADMIN_NATIONAL">ADMIN_NATIONAL</option>
      </select>

      {/* 🔥 INSPECTION */}
      {form.role === "ADMIN_IEF" && (
        <select
          className="border p-2 w-full"
          value={form.inspection_id ?? ""}
          onChange={(e) =>
            setForm({
              ...form,
              inspection_id: e.target.value
                ? Number(e.target.value)
                : null
            })
          }
        >
          <option value="">-- Choisir une inspection --</option>
          {inspections.map((i) => (
            <option key={i.id} value={i.id}>
              {i.nom}
            </option>
          ))}
        </select>
      )}

      {/* 🔥 ACADEMIE */}
      {form.role === "ADMIN_ACADEMIE" && (
        <select
          className="border p-2 w-full"
          value={form.academie_id ?? ""}
          onChange={(e) =>
            setForm({
              ...form,
              academie_id: e.target.value
                ? Number(e.target.value)
                : null
            })
          }
        >
          <option value="">-- Choisir une académie --</option>
          {academies.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nom}
            </option>
          ))}
        </select>
      )}

      {/* SUBMIT */}
      <button className="bg-blue-600 text-white px-4 py-2 rounded">
        Créer utilisateur
      </button>

    </form>
  );
};

export default UserForm;