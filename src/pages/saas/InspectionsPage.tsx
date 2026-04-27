// src/pages/saas/InspectionsPage.tsx

import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";

import {
  getInspections,
} from "../../api/inspections";

import { getAcademies } from "../../api/academies";

import InspectionActions from "../../features/saas/inspections/InspectionActions";
import InspectionCreateModal from "../../features/saas/inspections/InspectionCreateModal";
import InspectionEditModal from "../../features/saas/inspections/InspectionEditModal";

import type { ColumnDef } from "@tanstack/react-table";

export default function InspectionsPage() {
  const [data, setData] = useState<any[]>([]);
  const [academies, setAcademies] = useState<any[]>([]);
  const [academieId, setAcademieId] = useState("");

  const [editing, setEditing] = useState<any>(null);
  const [openCreate, setOpenCreate] = useState(false);

  // 🔁 LOAD DATA
  const load = () =>
    getInspections(academieId ? Number(academieId) : undefined)
      .then(setData);

  // 🔁 LOAD ACADEMIES
  useEffect(() => {
    getAcademies().then(setAcademies);
  }, []);

  // 🔁 RELOAD ON FILTER
  useEffect(() => {
    load();
  }, [academieId]);

  // 📊 TABLE COLUMNS
  const columns: ColumnDef<any>[] = [
    {
      header: "Nom",
      accessorKey: "nom",
    },
    {
      header: "Code",
      accessorKey: "code",
    },
    {
      header: "Département",
      accessorKey: "departement",
    },
    {
      header: "Académie",
      accessorKey: "academie_nom",
    },
    {
      header: "Actions",
      cell: ({ row }) => (
        <InspectionActions
          inspection={row.original}
          onEdit={setEditing}
          onUpdated={load}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Inspections</h1>

        <button
          onClick={() => setOpenCreate(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Ajouter
        </button>
      </div>

      {/* FILTRE */}
      <div>
        <select
          className="border p-2 rounded"
          value={academieId}
          onChange={(e) => setAcademieId(e.target.value)}
        >
          <option value="">Toutes les académies</option>
          {academies.map((a: any) => (
            <option key={a.id} value={a.id}>
              {a.nom}
            </option>
          ))}
        </select>
      </div>

      {/* TABLE */}
      <DataTable
        data={Array.isArray(data) ? data : []}
        columns={columns}
      />

      {/* MODALS */}

      {openCreate && (
        <InspectionCreateModal
          onClose={() => setOpenCreate(false)}
          onCreated={load}
        />
      )}

      {editing && (
        <InspectionEditModal
          inspection={editing}
          onClose={() => setEditing(null)}
          onSaved={load}
        />
      )}

    </div>
  );
}