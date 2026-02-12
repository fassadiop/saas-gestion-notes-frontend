import { useState } from "react";
import {
  createPersonnel,
  type CreatePersonnelPayload,
} from "../../../services/personnel.api";

interface Props {
  onClose: () => void;
  onCreated: () => void;
}

export default function PersonnelCreateModal({
  onClose,
  onCreated,
}: Props) {
  const [form, setForm] =
    useState<CreatePersonnelPayload>({
      username: "",
      email: "",
      role: "ENSEIGNANT",
      password: "",
    });

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createPersonnel(form);
    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[420px] space-y-4">
        <h2 className="text-lg font-semibold">
          Ajouter un membre du personnel
        </h2>

        <form onSubmit={onSubmit} className="space-y-3">
          <input
            name="username"
            className="w-full border p-2 rounded"
            placeholder="Nom d’utilisateur"
            value={form.username}
            onChange={onChange}
            required
          />

          <input
            name="email"
            type="email"
            className="w-full border p-2 rounded"
            placeholder="Email"
            value={form.email}
            onChange={onChange}
            required
          />

          <select
            name="role"
            className="w-full border p-2 rounded"
            value={form.role}
            onChange={onChange}
          >
            <option value="DIRECTEUR">
              Directeur
            </option>
            <option value="ENSEIGNANT">
              Enseignant
            </option>
            <option value="PARENT">
              Parent
            </option>
          </select>

          <input
            name="password"
            type="password"
            className="w-full border p-2 rounded"
            placeholder="Mot de passe"
            value={form.password}
            onChange={onChange}
            required
          />

          <div className="flex justify-end gap-2 pt-2">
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
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
