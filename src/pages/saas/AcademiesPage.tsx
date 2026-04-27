// src/pages/saas/AcademiesPage.tsx

import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import type { ColumnDef } from "@tanstack/react-table";

import {
  getAcademies,
  type Academie,
} from "../../api/academies";

import AcademieCreateModal from "../../features/saas/academies/AcademieCreateModal";
import AcademieEditModal from "../../features/saas/academies/AcademieEditModal";
import AcademieActions from "../../features/saas/academies/AcademieActions";

export default function AcademiesPage() {
  const [data, setData] = useState<Academie[]>([]);
  const [editing, setEditing] = useState<Academie | null>(null);
  const [openCreate, setOpenCreate] = useState(false);

  const load = () => getAcademies().then(setData);

  useEffect(() => {
    load();
  }, []);

  const columns: ColumnDef<Academie>[] = [
    { header: "Nom", accessorKey: "nom" },
    { header: "Code", accessorKey: "code" },
    { header: "Région", accessorKey: "region" },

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
        <AcademieActions
          academie={row.original}
          onEdit={setEditing}
          onUpdated={load}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">

      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Académies</h1>

        <button
          onClick={() => setOpenCreate(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Ajouter
        </button>
      </div>

      <DataTable data={data} columns={columns} />

      {openCreate && (
        <AcademieCreateModal
          onClose={() => setOpenCreate(false)}
          onCreated={load}
        />
      )}

      {editing && (
        <AcademieEditModal
          academie={editing}
          onClose={() => setEditing(null)}
          onSaved={load}
        />
      )}
    </div>
  );
}