// src/pages/tenant/PersonnelPage.tsx

import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import {
  getPersonnel,
  type Personnel,
} from "../../services/personnel.api";
import PersonnelActions from "./personnel/PersonnelActions";
import PersonnelCreateModal from "../../features/tenants/personnel/PersonnelCreateModal";

export default function PersonnelPage() {
  const [items, setItems] = useState<Personnel[]>([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getPersonnel()
      .then((data) => {
        console.log("PERSONNEL:", data);
        setItems(data || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  /* =========================
     COLUMNS PREMIUM
  ========================= */
  const columns = [
    {
      header: "Utilisateur",
      cell: ({ row }: any) => {
        const u = row.original;
        return (
          <div>
            <p className="font-semibold">{u.username}</p>
            <p className="text-xs text-gray-500">{u.email}</p>
          </div>
        );
      },
    },
    {
      header: "Rôle",
      cell: ({ row }: any) => (
        <RoleBadge role={row.original.role} />
      ),
    },
    {
      header: "Statut",
      cell: ({ row }: any) => (
        <StatusBadge active={row.original.is_active} />
      ),
    },
    {
      header: "Actions",
      cell: ({ row }: any) => (
        <PersonnelActions
          user={row.original}
          onUpdated={load}
        />
      ),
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
          HEADER PREMIUM
      ========================= */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm">

        <div>
          <h1 className="text-2xl font-bold">
            👥 Personnel----
          </h1>
          <p className="text-gray-500 text-sm">
            Gérez les utilisateurs de votre établissement
          </p>
        </div>

        <button
          onClick={() => setOpenCreate(true)}
          className="px-5 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700"
        >
          ➕ Ajouter un utilisateur
        </button>

      </div>

      {/* =========================
          KPI RAPIDE
      ========================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        <KpiCard
          label="Total"
          value={items.length}
        />

        <KpiCard
          label="Actifs"
          value={items.filter(i => i.is_active).length}
          color="green"
        />

        <KpiCard
          label="Inactifs"
          value={items.filter(i => !i.is_active).length}
          color="red"
        />

        <KpiCard
          label="Rôles"
          value={new Set(items.map(i => i.role)).size}
        />

      </div>

      {/* =========================
          TABLE
      ========================= */}
      <div className="bg-white rounded-2xl border shadow-sm p-4">
        <DataTable<Personnel>
          columns={columns}
          data={items}
        />
      </div>

      {/* =========================
          MODAL
      ========================= */}
      {openCreate && (
        <PersonnelCreateModal
          onClose={() => setOpenCreate(false)}
          onCreated={load}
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

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`px-3 py-1 text-xs rounded-full font-medium ${
        active
          ? "bg-green-100 text-green-700"
          : "bg-gray-200 text-gray-600"
      }`}
    >
      {active ? "Actif" : "Inactif"}
    </span>
  );
}

function KpiCard({
  label,
  value,
  color = "blue",
}: {
  label: string;
  value: number;
  color?: "blue" | "green" | "red";
}) {
  const colorClass =
    color === "green"
      ? "text-green-600"
      : color === "red"
      ? "text-red-600"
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