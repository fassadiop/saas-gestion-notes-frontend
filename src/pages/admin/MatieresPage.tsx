// src/pages/admin/MatieresPage.tsx

import { useEffect, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";

import {
  getMatieres,
  deleteMatiere,
  type Matiere,
} from "../../api/matieres";

import { DataTable } from "../../components/ui/DataTable";
import ComposantesModal from "../../components/academique/ComposantesModal";
import MatiereFormModal from "../../components/academique/MatiereFormModal";
import BaremeModal from "../../components/academique/BaremeModal";

export default function MatieresPage() {
  const [matieres, setMatieres] =
    useState<Matiere[]>([]);

  const [selectedMatiere, setSelectedMatiere] =
    useState<Matiere | null>(null);

  const [openComposantesModal, setOpenComposantesModal] =
    useState(false);

  const [openMatiereModal, setOpenMatiereModal] =
    useState(false);

  const [composantesCount, setComposantesCount] =
    useState<Record<number, number>>({});

  const loadMatieres = async () => {
    const data = await getMatieres();
    setMatieres(data);
  };

  const [openBaremeModal, setOpenBaremeModal] = useState(false);
  const [selectedMatiereForBareme, setSelectedMatiereForBareme] =
    useState<Matiere | null>(null);

  useEffect(() => {
    loadMatieres();
  }, []);

  const columns: ColumnDef<Matiere>[] = [
    {
      header: "Matière",
      accessorKey: "nom",
    },
    {
      header: "Ordre",
      accessorKey: "ordre_affichage",
    },
    {
      header: "Composantes",
      cell: ({ row }) => {
        const count =
          composantesCount[row.original.id] ?? 0;

        return count === 0 ? (
          <span className="italic text-gray-400">
            Aucune
          </span>
        ) : (
          <span className="text-green-600 font-medium">
            {count} composante
            {count > 1 ? "s" : ""}
          </span>
        );
      },
    },
    {
      header: "Statut",
      cell: ({ row }) =>
        row.original.actif
          ? "✅ Actif"
          : "❌ Inactif",
    },
    {
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-3">
          {row.original.type_evaluation === "DIRECTE" && (
            <button
              className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-purple-300 text-white-700"
              onClick={() => {
                setSelectedMatiereForBareme(row.original);
                setOpenBaremeModal(true);
              }}
            >
              Barème
            </button>
          )}
          <button
            className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-blue-300 text-white-700"
            onClick={() => {
              setSelectedMatiere(row.original);
              setOpenComposantesModal(true);
            }}
          >
            Gérer composantes
          </button>

          <button
            className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-red-300 text-white-700"
            onClick={async () => {
              if (
                window.confirm(
                  "Supprimer cette matière ?"
                )
              ) {
                await deleteMatiere(
                  row.original.id
                );
                loadMatieres();
              }
            }}
          >
            Supprimer
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Matières
        </h1>

        <button
          className="bg-blue-600 text-white px-3 py-2 rounded"
          onClick={() =>
            setOpenMatiereModal(true)
          }
        >
          ➕ Ajouter matière
        </button>
      </div>

      <DataTable
        columns={columns}
        data={matieres}
        searchKey="nom"
      />

      {/* Modal Composantes */}
      <ComposantesModal
        open={openComposantesModal}
        onClose={() =>
          setOpenComposantesModal(false)
        }
        matiere={selectedMatiere}
        onCountChange={(count: number) => {
          if (!selectedMatiere) return;
          setComposantesCount((prev) => ({
            ...prev,
            [selectedMatiere.id]: count,
          }));
        }}
      />
      <BaremeModal
        open={openBaremeModal}
        onClose={() => setOpenBaremeModal(false)}
        matiereId={selectedMatiereForBareme?.id}
        matiereNom={selectedMatiereForBareme?.nom}
      />
      {/* Modal Ajout Matière */}
      <MatiereFormModal
        open={openMatiereModal}
        onClose={() =>
          setOpenMatiereModal(false)
        }
        onCreated={loadMatieres}
      />
    </div>
  );
}
