// src/pages/admin/ComposantesPage.tsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { ColumnDef } from "@tanstack/react-table";

import {
  getComposantes,
  createComposante
} from "../../api/matieres";

import type {
  Composante
} from "../../api/matieres";

import { deleteComposante } from "../../api/composantes";
import { DataTable } from "../../components/ui/DataTable";

export default function ComposantesPage() {
  const { matiereId } = useParams<{ matiereId: string }>();
  const [composantes, setComposantes] = useState<Composante[]>([]);

  const loadComposantes = async () => {
    if (!matiereId) return;
    const data = await getComposantes(Number(matiereId));
    setComposantes(data);
  };

  useEffect(() => {
    loadComposantes();
  }, [matiereId]);

  const columns: ColumnDef<Composante>[] = [
    {
      header: "Nom",
      accessorKey: "nom",
    },
    {
      header: "Type",
      accessorKey: "type",
      cell: ({ row }) =>
        row.original.type === "RESSOURCE"
          ? "📘 Ressource"
          : "🎯 Compétence",
    },
    {
      header: "Actions",
      cell: ({ row }) => (
        <button
          className="text-red-600 underline"
          onClick={async () => {
            if (
              confirm(
                "Supprimer cette composante ?"
              )
            ) {
              await deleteComposante(row.original.id);
              loadComposantes();
            }
          }}
        >
          Supprimer
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Composantes de la matière
        </h1>

        <button
          className="bg-blue-600 text-white px-3 py-2 rounded"
          onClick={async () => {
            if (!matiereId) return;

            await createComposante({
              nom: "Nouvelle composante",
              type: "RESSOURCE",
              matiere: Number(matiereId),
            });
            loadComposantes();
          }}
        >
          ➕ Ajouter composante
        </button>
      </div>

      <DataTable
        columns={columns}
        data={composantes}
        searchKey="nom"
      />
    </div>
  );
}
