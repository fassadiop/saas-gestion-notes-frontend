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

  /* =========================
     COLUMNS PREMIUM
  ========================= */

  const columns: ColumnDef<Eleve>[] = [
    {
      header: "Élève",
      cell: ({ row }) => {
        const e = row.original;

        return (
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold">
              {e.nom_complet?.[0]}
            </div>

            <div>
              <p className="font-medium">{e.nom_complet}</p>
              <p className="text-xs text-gray-500">
                Matricule: {e.matricule}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      header: "Sexe",
      accessorKey: "sexe",
      cell: ({ row }) => {
        const sexe = row.original.sexe;

        return (
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              sexe === "M"
                ? "bg-blue-100 text-blue-700"
                : "bg-pink-100 text-pink-700"
            }`}
          >
            {sexe === "M" ? "Garçon" : "Fille"}
          </span>
        );
      },
    },
    {
      header: "Actions",
      cell: ({ row }) => {
        const e = row.original;

        return (
          <div className="flex gap-2">
            <button
              className="px-3 py-1 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              onClick={() =>
                navigate(`/enseignant/eleves/${e.id}/notes`)
              }
            >
              Notes
            </button>

            <button
              className="px-3 py-1 text-xs bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              onClick={() =>
                navigate(`/enseignant/eleves/${e.id}/bulletin`)
              }
            >
              Bulletin
            </button>
          </div>
        );
      },
    },
  ];

  /* =========================
     LOADING STATE PREMIUM
  ========================= */

  if (loading) {
    return (
      <div className="p-6 space-y-4">
        <div className="h-6 w-48 bg-gray-200 animate-pulse rounded" />
        <div className="h-10 bg-gray-200 animate-pulse rounded" />
        <div className="h-64 bg-gray-200 animate-pulse rounded" />
      </div>
    );
  }

  /* =========================
     EMPTY STATE
  ========================= */

  if (eleves.length === 0) {
    return (
      <div className="p-6 text-center text-gray-500">
        Aucun élève dans cette classe
      </div>
    );
  }

  /* =========================
     UI PRINCIPALE
  ========================= */

  return (
    <div className="p-6 space-y-6">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Élèves de la classe
          </h1>
          <p className="text-sm text-gray-500">
            {eleves.length} élèves
          </p>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="text-sm px-4 py-2 bg-blue-200 border rounded-lg hover:bg-gray-100"
        >
          ← Retour
        </button>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-xl shadow-sm border">
          <p className="text-sm text-gray-500">Effectif</p>
          <p className="text-xl font-bold">{eleves.length}</p>
        </div>
      </div>

      {/* TABLE */}
      <DataTable<Eleve>
        columns={columns}
        data={eleves}
      />
    </div>
  );
}