// src/pages/admin/classes.tsx

import { useEffect, useState } from "react";
import {
  getClasses,
  createClasse,
  updateClasse,
  deleteClasse,
} from "../../api/classes";
import { getAnnees } from "../../api/annees";
import type { Classe } from "../../api/classes";
import type { AnneeScolaire } from "../../api/annees";
import { DataTable } from "../../components/ui/DataTable";
import type { ColumnDef } from "@tanstack/react-table";

export default function ClassesPage() {
  // ---------------- STATE ----------------
  const [classes, setClasses] = useState<Classe[]>([]);
  const [annees, setAnnees] = useState<AnneeScolaire[]>([]);
  const [anneeId, setAnneeId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const [editingClasse, setEditingClasse] = useState<Classe | null>(null);
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    nom: "",
    niveau: "",
    effectif_prevu: 0,
  });

  // ---------------- LOAD ----------------
  const refresh = async (aId: number) => {
    setLoading(true);
    try {
      const data = await getClasses(aId);
      setClasses(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAnnees().then((data) => {
      const list = data.results ?? data;
      setAnnees(list);

      const active = list.find((a: any) => a.actif);
      if (active) {
        setAnneeId(active.id);
        refresh(active.id);
      }
    });
  }, []);

  // ---------------- HANDLERS ----------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!anneeId) return;

    if (editingClasse) {
      await updateClasse(editingClasse.id, {
        ...form,
        annee: anneeId,
      });
    } else {
      await createClasse({ ...form, annee: anneeId });
    }

    setEditingClasse(null);
    setOpen(false);
    setForm({ nom: "", niveau: "", effectif_prevu: 0 });

    refresh(anneeId);
  };

  const handleEdit = (c: Classe) => {
    setEditingClasse(c);
    setForm({
      nom: c.nom,
      niveau: c.niveau,
      effectif_prevu: c.effectif_prevu,
    });
    setOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Supprimer cette classe ?")) return;

    await deleteClasse(id);

    if (anneeId) refresh(anneeId);
  };

  const columns: ColumnDef<Classe>[] = [
    {
      accessorKey: "nom",
      header: "Nom",
    },
    {
      accessorKey: "niveau",
      header: "Niveau",
    },
    {
      accessorKey: "effectif_prevu",
      header: "Effectif",
    },
    {
      header: "Actions",
      cell: ({ row }) => {
        const c = row.original;

        return (
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => handleEdit(c)}
              className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-blue-300 text-white-700"
            >
              Modifier
            </button>

            <button
              onClick={() => handleDelete(c.id)}
              className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-red-300 text-white-700"
            >
              Supprimer
            </button>
          </div>
        );
      },
    },
  ];

  // ---------------- RENDER ----------------
  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Gestion des classes</h1>
        <p className="text-gray-500">
          Administration des classes par année scolaire
        </p>
      </div>

      {/* SELECT ANNEE */}
      <div>
        <label className="mr-2 font-medium">Année :</label>
        <select
          className="border p-2 rounded"
          value={anneeId ?? ""}
          onChange={(e) => {
            const id = Number(e.target.value);
            setAnneeId(id);
            refresh(id);
          }}
        >
          <option value="">-- Choisir --</option>
          {annees.map((a) => (
            <option key={a.id} value={a.id}>
              {a.libelle} {a.actif ? "(active)" : ""}
            </option>
          ))}
        </select>
      </div>

      {/* ACTION */}
      <button
        onClick={() => {
          setEditingClasse(null);
          setOpen(true);
        }}
        disabled={!anneeId}
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        + Ajouter une classe
      </button>

      {/* TABLE */}
      <DataTable<Classe>
        data={classes}
        columns={columns}
        searchKey="nom"
        loading={loading}
      />

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl w-[400px] space-y-4"
          >
            <h2 className="text-lg font-semibold">
              {editingClasse ? "Modifier la classe" : "Ajouter une classe"}
            </h2>

            <input
              className="w-full border p-2 rounded"
              placeholder="Nom (CP A)"
              value={form.nom}
              onChange={(e) =>
                setForm({ ...form, nom: e.target.value })
              }
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Niveau (CP)"
              value={form.niveau}
              onChange={(e) =>
                setForm({ ...form, niveau: e.target.value })
              }
            />

            <input
              type="number"
              className="w-full border p-2 rounded"
              placeholder="Effectif"
              value={form.effectif_prevu}
              onChange={(e) =>
                setForm({
                  ...form,
                  effectif_prevu: Number(e.target.value),
                })
              }
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Annuler
              </button>

              <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}