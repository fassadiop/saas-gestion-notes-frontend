// src/pages/enseignant/ClasseElevesPage.tsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DataTable } from "../../components/ui/DataTable";
import { getElevesByClasse } from "../../api/enseignant";
import type { Eleve } from "../../api/enseignant";
import type { ColumnDef } from "@tanstack/react-table";

export default function ClasseElevesPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [eleves, setEleves] = useState<Eleve[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      getElevesByClasse(Number(id))
        .then(setEleves)
        .finally(() => setLoading(false));
    }
  }, [id]);

  const columns: ColumnDef<Eleve>[] = [
    {
      header: "Élève",
      accessorKey: "nom_complet",
    },
    {
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-3">
          <button
            className="text-blue-600 text-sm hover:underline"
            onClick={() =>
              navigate(
                `/enseignant/eleves/${row.original.id}/notes`
              )
            }
          >
            Notes
          </button>

          <button
            className="text-green-600 text-sm hover:underline"
            onClick={() =>
              navigate(`/enseignant/eleves/${row.original.id}/bulletin`)
            }
          >
            Bulletin
          </button>
        </div>
      ),
    },
  ];

  if (loading) {
    return <p>Chargement…</p>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">
        Élèves de la classe
      </h1>

      <DataTable<Eleve>
        columns={columns}
        data={eleves}
      />
    </div>
  );
}
