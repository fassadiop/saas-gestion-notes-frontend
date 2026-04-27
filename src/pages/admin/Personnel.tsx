// src/pages/tenant/PersonnelPage.tsx

import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import {
  getPersonnel,
  createPersonnel,
} from "../../api/personnel";
import type { Personnel } from "../../api/personnel";
import PersonnelEditModal from "../../features/tenants/personnel/PersonnelEditModal";
import AffectationClasseModal from "../../features/tenants/personnel/AffectationClasseModal";
import { useAuth } from "../../auth/AuthContext";

export default function PersonnelPage() {
  const [personnel, setPersonnel] = useState<Personnel[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    telephone: "",
    cni: "",
    password: "",
    role: "ENSEIGNANT" as "ENSEIGNANT" | "DIRECTEUR",
  });

  const [editing, setEditing] = useState<Personnel | null>(null);
  const [affecting, setAffecting] = useState<Personnel | null>(null);

  const { user: currentUser } = useAuth();
  if (!currentUser) return null;

  const loadPersonnel = async () => {
    setLoading(true);

    const res = await getPersonnel(page);

    setPersonnel(res.results);
    setTotal(res.count);

    setLoading(false);
  };

  useEffect(() => {
    loadPersonnel();
  }, [page]);

  useEffect(() => {
    loadPersonnel();
  }, [page]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createPersonnel(form);

    setForm({
      username: "",
      first_name: "",
      last_name: "",
      email: "",
      telephone: "",
      cni: "",
      password: "",
      role: "ENSEIGNANT",
    });

    loadPersonnel();
  };
  /* =========================
     COLUMNS PREMIUM
  ========================= */
  const columns = [
    {
      accessorKey: "first_name",
      header: "Prénom",
      cell: ({ row }: any) => (
        <span className="font-medium">
          {row.original.first_name}
        </span>
      ),
    },
    {
      accessorKey: "last_name",
      header: "Nom",
      cell: ({ row }: any) => (
        <span className="font-medium">
          {row.original.last_name}
        </span>
      ),
    },
    {
      accessorKey: "username",
      header: "Nom utilisateur",
      cell: ({ row }: any) => (
        <span className="font-medium">
          {row.original.username}
        </span>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }: any) => (
        <span className="text-gray-600">
          {row.original.email}
        </span>
      ),
    },
    {
      accessorKey: "telephone",
      header: "Téléphone",
      cell: ({ row }: any) => (
        <span className="text-gray-600">
          {row.original.telephone}
        </span>
      ),
    },
    {
      accessorKey: "cni",
      header: "CNI",
      cell: ({ row }: any) => (
        <span className="text-gray-600">
          {row.original.cni}
        </span>
      ),
    },
    {
      accessorKey: "role",
      header: "Rôle",
      cell: ({ row }: any) => (
        <RoleBadge role={row.original.role} />
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => {
        const p = row.original as Personnel;

        return (
          <div className="flex gap-2">
            <button
              className="px-3 py-1 text-sm rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
              onClick={() => setAffecting(p)}
            >
              Classes
            </button>

            <button
              className="px-3 py-1 text-sm rounded-lg bg-gray-100 hover:bg-gray-200"
              onClick={() => setEditing(p)}
            >
              Modifier
            </button>
          </div>
        );
      },
    },
  ];

  /* =========================
     LOADING
  ========================= */
  if (loading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-6 w-1/3 bg-gray-200 rounded" />
        <div className="h-40 bg-gray-200 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">

      {/* =========================
          HEADER
      ========================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm">

        <div>
          <h1 className="text-2xl font-bold">
            👥 Personnel de l'établissement
          </h1>
          <p className="text-gray-500 text-sm">
            Gestion des utilisateurs
          </p>
        </div>

      </div>

      {/* =========================
          KPI
      ========================= */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

        <Kpi label="Total" value={personnel.length} />

        <Kpi
          label="Enseignants"
          value={personnel.filter(p => p.role === "ENSEIGNANT").length}
          color="blue"
        />

        <Kpi
          label="Directeurs"
          value={personnel.filter(p => p.role === "DIRECTEUR").length}
          color="green"
        />

      </div>

      {/* =========================
          FORMULAIRE PREMIUM
      ========================= */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-5 rounded-2xl border shadow-sm space-y-4"
      >
        <h2 className="font-semibold">➕ Ajouter un utilisateur</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Prénom"
            value={form.first_name}
            onChange={(e) =>
              setForm({ ...form, first_name: e.target.value })
            }
            required
          />
          
          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Nom"
            value={form.last_name}
            onChange={(e) =>
              setForm({ ...form, last_name: e.target.value })
            }
            required
          />

          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Téléphone"
            value={form.telephone}
            onChange={(e) =>
              setForm({ ...form, telephone: e.target.value })
            }
            required
          />

          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Numéro d'identification national (cni)"
            value={form.cni}
            onChange={(e) =>
              setForm({ ...form, cni: e.target.value })
            }
            required
          />

          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            required
          />

          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            placeholder="Username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
            required
          />

          <input
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
            type="password"
            placeholder="Mot de passe"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
            required
          />

          <select
            className="border p-3 rounded-lg focus:ring-2 focus:ring-blue-400"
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

        <button className="px-5 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700">
          Ajouter
        </button>
      </form>

      {/* =========================
          TABLE
      ========================= */}
      <div className="bg-white p-4 rounded-2xl border shadow-sm">
        <DataTable<Personnel>
          columns={columns}
          data={personnel}
          total={total}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
        />
      </div>

      {/* =========================
          MODALS
      ========================= */}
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

/* =========================
   COMPONENTS
========================= */

function RoleBadge({ role }: { role: string }) {
  return (
    <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 font-medium">
      {role}
    </span>
  );
}

function Kpi({
  label,
  value,
  color = "blue",
}: {
  label: string;
  value: number;
  color?: "blue" | "green";
}) {
  const colorClass =
    color === "green"
      ? "text-green-600"
      : "text-blue-600";

  return (
    <div className="bg-white p-4 rounded-2xl border shadow-sm">
      <p className="text-xs text-gray-500">{label}</p>
      <p className={`text-xl font-bold ${colorClass}`}>
        {value}
      </p>
    </div>
  );
}