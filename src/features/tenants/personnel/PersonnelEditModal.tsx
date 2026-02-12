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
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Personnel["role"]>("ENSEIGNANT");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setUsername(personnel.username);
    setEmail(personnel.email);
    setRole(personnel.role);
  }, [personnel]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload: any = {
      username,
      email,
      role,
    };

    // 🔐 mot de passe optionnel
    if (password.trim() !== "") {
      payload.password = password;
    }

    await updatePersonnel(personnel.id, payload);
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded w-[420px] space-y-4">
        <h2 className="text-lg font-semibold">
          Modifier le personnel
        </h2>

        <form onSubmit={submit} className="space-y-3">
          <input
            className="w-full border p-2 rounded"
            placeholder="Nom utilisateur"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            className="w-full border p-2 rounded"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <select
            className="w-full border p-2 rounded"
            value={role}
            onChange={(e) =>
              setRole(e.target.value as Personnel["role"])
            }
          >
            <option value="ENSEIGNANT">Enseignant</option>
            <option value="DIRECTEUR">Directeur</option>
            <option value="PARENT">Parent</option>
          </select>

          <input
            className="w-full border p-2 rounded"
            type="password"
            placeholder="Nouveau mot de passe (optionnel)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
