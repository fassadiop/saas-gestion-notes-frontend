// src/pages/saas/TenantsList.tsx

import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import { getTenants } from "../../services/tenant.api";
import TenantActions from "../../features/saas/tenants/TenantActions";
import TenantEditModal from "../../features/saas/tenants/TenantEditModal";
import type { ColumnDef } from "@tanstack/react-table";
import type { Tenant } from "../../api/tenants";
import TenantCreateModal from "./TenantCreateModal";
import api from "../../api/axios";
export default function TenantsList() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [openCreate, setOpenCreate] = useState(false);
  
  const load = async () => {
    const res = await api.get("/tenants/");
    setTenants(res.data.results);
  };

  useEffect(() => {
    load();
  }, []);

  const columns: ColumnDef<any>[] = [
    { header: "Nom", accessorKey: "nom" },
    { header: "Code", accessorKey: "code" },

    {
      header: "Académie",
      cell: ({ row }) => row.original.academie_nom ?? "-"
    },
    {
      header: "Inspection",
      cell: ({ row }) => row.original.inspection_nom ?? "-"
    },

    {
      header: "Type",
      cell: ({ row }) => (
        <span className="px-2 py-1 rounded bg-gray-100 text-xs">
          {row.original.type}
        </span>
      ),
    },

    {
      header: "Statut",
      cell: ({ row }) => (
        <span
          className={`px-2 py-1 text-xs rounded ${
            row.original.actif
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {row.original.actif ? "Actif" : "Inactif"}
        </span>
      ),
    },

    {
      header: "Actions",
      cell: ({ row }) => (
        <TenantActions
          tenant={row.original}
          onEdit={setEditing}
          onUpdated={load}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Établissements</h1>

        <button
          onClick={() => setOpenCreate(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Ajouter
        </button>
      </div>

      <DataTable data={Array.isArray(tenants) ? tenants : []} columns={columns} />

      {openCreate && (
        <TenantCreateModal
          onClose={() => setOpenCreate(false)}
          onCreated={load}
        />
      )}

      {editing && (
        <TenantEditModal
          tenant={editing}
          onClose={() => setEditing(null)}
          onSaved={load}
        />
      )}
    </div>
  );
}