import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import {
  getPersonnel,
  createPersonnel,
} from "../../api/personnel";
import type { Personnel } from "../../api/personnel";
import PersonnelEditModal from "../../features/tenants/personnel/PersonnelEditModal";
import { useAuth } from "../../auth/AuthContext";
import AffectationClasseModal from "../../features/tenants/personnel/AffectationClasseModal";

export default function PersonnelPage() {
  const [personnel, setPersonnel] = useState<Personnel[]>([]);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "ENSEIGNANT" as "ENSEIGNANT" | "DIRECTEUR",
  });
  const [affecting, setAffecting] =
  useState<Personnel | null>(null);

  const { user: currentUser } = useAuth();
  
  if (!currentUser) {
    return null; // ou loader
  }


  const [editing, setEditing] = useState<Personnel | null>(null);

  const loadPersonnel = async () => {
    const data = await getPersonnel();
    setPersonnel(data);
  };

  useEffect(() => {
    loadPersonnel();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await createPersonnel(form);

    setForm({
      username: "",
      email: "",
      password: "",
      role: "ENSEIGNANT",
    });

    loadPersonnel();
  };

  const columns = [
  {
    accessorKey: "username",
    header: "Utilisateur",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "role",
    header: "Rôle",
  },
  {
    header: "Actions",
    cell: ({ row }: any) => {
      const p = row.original as Personnel;

      return (
        <div className="flex gap-2 justify-center">
          <button
            className="px-2 py-1 text-sm border rounded"
            onClick={() => setAffecting(p)}
          >
            Classes
          </button>
          <button
            className="px-2 py-1 text-sm border rounded"
            onClick={() => setEditing(p)}
          >
            Modifier
          </button>
        </div>
      );
    },
  },
];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Personnel</h1>

      {/* Formulaire création */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 shadow rounded space-y-4"
      >
        <div className="grid grid-cols-4 gap-4">
          <input
            className="border p-2 rounded"
            placeholder="Nom utilisateur"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
            required
          />

          <input
            className="border p-2 rounded"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            className="border p-2 rounded"
            type="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <select
            className="border p-2 rounded"
            value={form.role}
            onChange={(e) =>
              setForm({
                ...form,
                role: e.target.value as
                  | "ENSEIGNANT"
                  | "DIRECTEUR",
              })
            }
          >
            <option value="ENSEIGNANT">Enseignant</option>
            <option value="DIRECTEUR">Directeur</option>
          </select>
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Ajouter
        </button>
      </form>

      {/* Liste */}
      <DataTable<Personnel>
        columns={columns}
        data={personnel}
      />
      {editing && (
      <PersonnelEditModal
          personnel={editing}
          onClose={() => setEditing(null)}
          onSaved={loadPersonnel}
        />
      )}
      {affecting && (
        <AffectationClasseModal
          enseignant={affecting}
          onClose={() => setAffecting(null)}
        />
      )}
    </div>
  );
}
