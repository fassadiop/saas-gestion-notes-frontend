import { useEffect, useState } from "react";
import { updatePersonnel } from "../../../api/personnel";
import type { Personnel } from "../../../api/personnel";

interface Props {
  personnel: Personnel;
  onClose: () => void;
  onSaved: () => void;
}

export default function PersonnelEditModal({
  personnel,
  onClose,
  onSaved,
}: Props) {
  const [form, setForm] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    telephone: "",
    cni: "",
    role: "ENSEIGNANT" as Personnel["role"],
    password: "",
  });

  useEffect(() => {
    setForm({
      username: personnel.username || "",
      first_name: personnel.first_name || "",
      last_name: personnel.last_name || "",
      email: personnel.email || "",
      telephone: personnel.telephone || "",
      cni: personnel.cni || "",
      role: personnel.role,
      password: "",
    });
  }, [personnel]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: any = {
      username: form.username,
      first_name: form.first_name,
      last_name: form.last_name,
      email: form.email,
      telephone: form.telephone,
      cni: form.cni,
      role: form.role,
    };

    if (form.password.trim() !== "") {
      payload.password = form.password;
    }
    
    try {
      await updatePersonnel(personnel.id, payload);
      onSaved();
      onClose();
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la modification");
    }
  }
  
  return (
    <div
      className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white rounded-2xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">
            ✏️ Modifier le personnel
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={submit} className="p-6 space-y-5">

          {/* IDENTITÉ */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-2">
              Informations personnelles
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Prénom"
                value={form.first_name}
                onChange={(e) =>
                  setForm({ ...form, first_name: e.target.value })
                }
                required
              />

              <input
                className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Nom"
                value={form.last_name}
                onChange={(e) =>
                  setForm({ ...form, last_name: e.target.value })
                }
                required
              />

              <input
                className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Téléphone"
                value={form.telephone}
                onChange={(e) =>
                  setForm({ ...form, telephone: e.target.value })
                }
              />

              <input
                className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="CNI"
                value={form.cni}
                onChange={(e) =>
                  setForm({ ...form, cni: e.target.value })
                }
              />

            </div>
          </div>

          {/* COMPTE */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 mb-2">
              Informations de connexion
            </h3>

            <div className="space-y-4">

              <input
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                placeholder="Nom utilisateur"
                value={form.username}
                onChange={(e) =>
                  setForm({ ...form, username: e.target.value })
                }
                required
              />

              <input
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                type="email"
                placeholder="Email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />

              <select
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value as Personnel["role"],
                  })
                }
              >
                <option value="ENSEIGNANT">Enseignant</option>
                <option value="DIRECTEUR">Directeur</option>
                <option value="PARENT">Parent</option>
              </select>

              <input
                className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                type="password"
                placeholder="Nouveau mot de passe (optionnel)"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
              />

            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border hover:bg-gray-100"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
            >
              Enregistrer
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}