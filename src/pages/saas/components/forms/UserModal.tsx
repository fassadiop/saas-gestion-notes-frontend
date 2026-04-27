// components/forms/UserModal.tsx

import { useState, useEffect } from "react";
import api from "../../../../api/axios";

const UserModal = ({ user, onClose, onSuccess }: any) => {

  const [inspections, setInspections] = useState<any[]>([]);
  const [academies, setAcademies] = useState<any[]>([]);

  type UserFormType = {
  username: string;
  password: string;
  role: string;
  inspection_id: number | null;
  academie_id: number | null;
};

const [form, setForm] = useState<UserFormType>({
  username: user?.username || "",
  password: "",
  role: user?.role || "ADMIN_IEF",
  inspection_id: null,
  academie_id: null,
});

  // 🔥 Charger les academies
    useEffect(() => {
    api.get("/academies/")
        .then(res => setAcademies(res.data.results))
        .catch(err => console.error(err));
    }, []);

  // 🔥 Charger les inspections
  useEffect(() => {
    api.get("/inspections/")
      .then(res => setInspections(res.data.results))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async () => {
    try {
        const payload: any = {
        ...form,
        };

        if (payload.role !== "ADMIN_IEF") {
        delete payload.inspection_id;
        }

        if (payload.role !== "ADMIN_ACADEMIE") {
        delete payload.academie_id;
        }

        if (user) {
        await api.put(`/users/${user.id}/`, payload);
        } else {
        await api.post("/users/", payload);
        }

        onSuccess();
    } catch (err: any) {
        console.error(err.response?.data);
        alert(JSON.stringify(err.response?.data, null, 2));
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white p-6 rounded-2xl w-96 space-y-4">

        <h3 className="font-semibold">
          {user ? "Modifier" : "Créer"} utilisateur
        </h3>

        {/* USERNAME */}
        <input
          placeholder="Username"
          className="border p-2 w-full"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        {/* PASSWORD */}
        {!user && (
          <input
            type="password"
            placeholder="Mot de passe"
            className="border p-2 w-full"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        )}

        {/* ROLE */}
        <select
          className="border p-2 w-full"
          value={form.role}
          onChange={(e) =>
            setForm({
              ...form,
              role: e.target.value,
              inspection_id: null,
              academie_id: null
            })
          }
        >
          <option value="ADMIN_IEF">ADMIN_IEF</option>
          <option value="ADMIN_ACADEMIE">ADMIN_ACADEMIE</option>
          <option value="ADMIN_NATIONAL">ADMIN_NATIONAL</option>
          <option value="ADMIN_TENANT">ADMIN_TENANT</option>
        </select>

        {/* 🔥 INSPECTION (UNIQUEMENT IEF) */}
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
            {inspections.map((i: any) => (
              <option key={i.id} value={i.id}>
                {i.nom}
              </option>
            ))}
          </select>
        )}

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
            {academies.map((a: any) => (
            <option key={a.id} value={a.id}>
                {a.nom}
            </option>
            ))}
        </select>
        )}

        {/* ACTIONS */}
        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Annuler</button>

          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Valider
          </button>
        </div>

      </div>
    </div>
  );
};

export default UserModal;