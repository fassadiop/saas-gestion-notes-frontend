// src/pages/saas/TrimestresPage.tsx

import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import TrimestreActions from "../../features/saas/trimestres/TrimestreActions";
import TrimestreCreateModal from "../../features/saas/trimestres/TrimestreCreateModal";
import TrimestreEditModal from "../../features/saas/trimestres/TrimestreEditModal";
import { getTrimestres } from "../../api/trimestre";

export default function TrimestresPage() {
  const [data, setData] = useState([]);
  const [editing, setEditing] = useState<any>(null);
  const [openCreate, setOpenCreate] = useState(false);

  const load = async () => {
    const res = await getTrimestres();

    const dataArray = Array.isArray(res)
      ? res
      : res?.results || [];

    setData(dataArray);
  };

  useEffect(() => {
    load();
  }, []);

  const numerosExistants = data.map((t: any) => t.numero);

  const numerosDisponibles = [1, 2, 3].filter(
    (n) => !numerosExistants.includes(n)
  );

  const columns = [
    {
      header: "Trimestre",
      cell: ({ row }: any) => `T${row.original.numero}`,
    },
    { header: "Année", accessorKey: "annee_nom" },

    {
      header: "Période",
      cell: ({ row }: any) =>
        `${row.original.date_debut} → ${row.original.date_fin}`,
    },

    {
      header: "Statut",
      cell: ({ row }: any) => {
        const t = row.original;

        if (t.cloture)
          return <span className="text-red-600">Clôturé</span>;

        if (t.actif)
          return <span className="text-green-600">Actif</span>;

        return <span className="text-gray-500">Inactif</span>;
      },
    },

    {
      header: "Actions",
      cell: ({ row }: any) => (
        <TrimestreActions
          trimestre={row.original}
          onEdit={setEditing}
          onUpdated={load}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="text-2xl font-bold">Trimestres</h1>

        <button
          onClick={() => setOpenCreate(true)}
          disabled={numerosDisponibles.length === 0}
          className={`px-4 py-2 rounded text-white ${
            numerosDisponibles.length === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600"
          }`}
        >
          + Ajouter
        </button>
      </div>

      <DataTable data={data} columns={columns} />

      {openCreate && (
        <TrimestreCreateModal
          numerosDisponibles={numerosDisponibles}
          onClose={() => setOpenCreate(false)}
          onCreated={load}
        />
      )}

      {editing && (
        <TrimestreEditModal
          trimestre={editing}
          onClose={() => setEditing(null)}
          onSaved={load}
        />
      )}
    </div>
  );
}