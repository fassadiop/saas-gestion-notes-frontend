// src/pages/admin/BaremesPage.tsx

import { useEffect, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";

import { getClasses } from "../../api/classes";
import { getMatieres, getComposantes } from "../../api/matieres";
import { getAnnees } from "../../api/annees";
import {
  createBareme,
  getBaremes,
  deleteBareme,
} from "../../api/baremes";

import type { Bareme } from "../../api/baremes";
import { DataTable } from "../../components/ui/DataTable";

interface Matiere {
  id: number;
  nom: string;
  type_evaluation: "DIRECTE" | "PAR_COMPOSANTE";
}

export default function BaremesPage() {
  // =========================
  // STATE
  // =========================
  const [openModal, setOpenModal] = useState(false);
  const [classes, setClasses] = useState<any[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [composantes, setComposantes] = useState<any[]>([]);
  const [annees, setAnnees] = useState<any[]>([]);

  const [baremes, setBaremes] = useState<Bareme[]>([]);
  const [allBaremes, setAllBaremes] = useState<Bareme[]>([]);

  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    classe: "",
    matiere: "",
    annee: "",
    type: "",
  });

  const [form, setForm] = useState({
    classe: "",
    matiere: "",
    composante: "",
    annee: "",
    valeur_max: 10,
  });

  const selectedMatiere = matieres.find(
    (m) => m.id === Number(form.matiere)
  );

  // =========================
  // LOAD
  // =========================
  const loadBaremes = async () => {
    setLoading(true);
    try {
      const data = await getBaremes();
      setBaremes(data);
      setAllBaremes(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getMatieres().then(setMatieres);
    getAnnees().then(setAnnees);
    loadBaremes();
  }, []);

  useEffect(() => {
    if (form.annee) {
      getClasses(Number(form.annee)).then(setClasses);
    }
  }, [form.annee]);

  // =========================
  // COMPOSANTES
  // =========================
  useEffect(() => {
    if (
      selectedMatiere &&
      selectedMatiere.type_evaluation === "PAR_COMPOSANTE"
    ) {
      getComposantes(selectedMatiere.id).then(setComposantes);
    } else {
      setComposantes([]);
      setForm((f) => ({ ...f, composante: "" }));
    }
  }, [form.matiere]);

  // =========================
  // FILTRES (NON DESTRUCTIF)
  // =========================
  useEffect(() => {
    let data = [...allBaremes];

    if (filters.classe) {
      data = data.filter((b) => b.classe_nom === filters.classe);
    }

    if (filters.matiere) {
      data = data.filter((b) => b.matiere_nom === filters.matiere);
    }

    if (filters.annee) {
      data = data.filter((b) => b.annee_nom === filters.annee);
    }

    if (filters.type) {
      data = data.filter((b) => b.type === filters.type);
    }

    setBaremes(data);
  }, [filters, allBaremes]);

  // =========================
  // CREATE
  // =========================
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedMatiere) return;

    await createBareme({
      classe: Number(form.classe),
      annee: Number(form.annee),
      valeur_max: form.valeur_max,

      matiere:
        selectedMatiere.type_evaluation === "DIRECTE"
          ? Number(form.matiere)
          : undefined,

      composante:
        selectedMatiere.type_evaluation === "PAR_COMPOSANTE"
          ? Number(form.composante)
          : undefined,
    });

    setForm({
      classe: "",
      matiere: "",
      composante: "",
      annee: "",
      valeur_max: 10,
    });
    setComposantes([]);
    loadBaremes();
  };

  // =========================
  // COLUMNS (UX PRO)
  // =========================
  const columns: ColumnDef<Bareme>[] = [
    {
      header: "Classe",
      accessorKey: "classe_nom",
      cell: ({ row }) => (
        <div className="font-medium">{row.original.classe_nom}</div>
      ),
    },

    {
      header: "Matière",
      accessorKey: "matiere_nom",
      cell: ({ row }) => (
        <div>
          {row.original.matiere_nom ?? (
            <span className="text-gray-400 italic">—</span>
          )}
        </div>
      ),
    },

    {
      header: "Type",
      cell: ({ row }) =>
        row.original.type === "COMPOSANTE" ? (
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
            Composante
          </span>
        ) : (
          <span className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
            Direct
          </span>
        ),
    },

    {
      header: "Composante",
      cell: ({ row }) =>
        row.original.composante_nom ? (
          <span className="text-sm">{row.original.composante_nom}</span>
        ) : (
          <span className="text-gray-400 italic">—</span>
        ),
    },

    {
      header: "Année",
      accessorKey: "annee_nom",
      cell: ({ row }) => (
        <div className="text-sm">{row.original.annee_nom}</div>
      ),
    },

    // 🔥 COLONNE MAX (ALIGNEMENT PRO)
    {
      header: "Max",
      accessorKey: "valeur_max",
      cell: ({ row }) => (
        <div className="text-right font-semibold tabular-nums">
          {row.original.valeur_max}
        </div>
      ),
    },

    {
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex justify-center">
          <button
            className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-red-300 text-white-700"
            // className="text-red-600 hover:text-red-800 text-sm font-medium"
            onClick={async () => {
              if (!confirm("Supprimer ce barème ?")) return;
              await deleteBareme(row.original.id);
              loadBaremes();
            }}
          >
            Supprimer
          </button>
        </div>
      ),
    },
  ];

  // =========================
  // UI
  // =========================
  return (
    <div className="space-y-6">

      {/* ================= FORM ================= */}
      {/* <form
        onSubmit={submit}
        className="bg-white p-4 shadow rounded grid grid-cols-5 gap-4"
      >

        <select
          className="border p-2 rounded"
          value={form.annee}
          onChange={(e) =>
            setForm({ ...form, annee: e.target.value })
          }
        >
          <option value="">Année</option>
          {annees.map((a) => (
            <option key={a.id} value={a.id}>
              {a.libelle}
            </option>
          ))}
        </select>
        
        <select
          className="border p-2 rounded"
          value={form.classe}
          onChange={(e) =>
            setForm({ ...form, classe: e.target.value })
          }
        >
          <option value="">Classe</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom}
            </option>
          ))}
        </select>

        <select
          className="border p-2 rounded"
          value={form.matiere}
          onChange={(e) =>
            setForm({ ...form, matiere: e.target.value })
          }
        >
          <option value="">Matière</option>
          {matieres.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nom}
            </option>
          ))}
        </select>

        <select
          className="border p-2 rounded"
          value={form.composante}
          onChange={(e) =>
            setForm({ ...form, composante: e.target.value })
          }
          disabled={
            !selectedMatiere ||
            selectedMatiere.type_evaluation === "DIRECTE"
          }
        >
          <option value="">Composante</option>
          {composantes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom}
            </option>
          ))}
        </select>

        <input
          type="number"
          className="border p-2 rounded"
          value={form.valeur_max}
          onChange={(e) =>
            setForm({
              ...form,
              valeur_max: Number(e.target.value),
            })
          }
        />

        <button className="col-span-5 bg-blue-600 text-white py-2 rounded">
          Créer le barème
        </button>
      </form> */}
      {/* ================= FILTRES ================= */}
      <div className="flex gap-4 flex-wrap bg-white p-4 rounded shadow">

        <select
          className="border p-2 rounded"
          onChange={(e) =>
            setFilters({ ...filters, classe: e.target.value })
          }
        >
          <option value="">Toutes les classes</option>
          {classes.map((c) => (
            <option key={c.id}>{c.nom}</option>
          ))}
        </select>

        <select
          className="border p-2 rounded"
          onChange={(e) =>
            setFilters({ ...filters, matiere: e.target.value })
          }
        >
          <option value="">Toutes les matières</option>
          {matieres.map((m) => (
            <option key={m.id}>{m.nom}</option>
          ))}
        </select>

        <select
          className="border p-2 rounded"
          onChange={(e) =>
            setFilters({ ...filters, annee: e.target.value })
          }
        >
          <option value="">Toutes les années</option>
          {annees.map((a) => (
            <option key={a.id}>{a.libelle}</option>
          ))}
        </select>

        <select
          className="border p-2 rounded"
          onChange={(e) =>
            setFilters({ ...filters, type: e.target.value })
          }
        >
          <option value="">Tous les types</option>
          <option value="DIRECT">Direct</option>
          <option value="COMPOSANTE">Composante</option>
        </select>

      </div>
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">Gestion des barèmes</h1>

            <button
              onClick={() => setOpenModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              + Ajouter un barème
            </button>
          </div>
      {/* ================= TABLE ================= */}
      <DataTable
        data={baremes}
        columns={columns}
        searchKey="classe_nom"
        loading={loading}
      />
      {openModal && (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
        
        <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 space-y-4">
          
          {/* HEADER */}
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Ajouter un barème</h2>
            <button
              onClick={() => setOpenModal(false)}
              className="text-gray-500 hover:text-black"
            >
              ✕
            </button>
          </div>

          {/* FORM */}
          <form
            onSubmit={async (e) => {
              await submit(e);
              setOpenModal(false); // 🔥 ferme après création
            }}
            className="grid grid-cols-2 gap-4"
          >
            <select
              className="border p-2 rounded"
              value={form.annee}
              onChange={(e) =>
                setForm({ ...form, annee: e.target.value })
              }
            >
              <option value="">Année</option>
              {annees.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.libelle}
                </option>
              ))}
            </select>

            <select
              className="border p-2 rounded"
              value={form.classe}
              onChange={(e) =>
                setForm({ ...form, classe: e.target.value })
              }
            >
              <option value="">Classe</option>
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>

            <select
              className="border p-2 rounded"
              value={form.matiere}
              onChange={(e) =>
                setForm({ ...form, matiere: e.target.value })
              }
            >
              <option value="">Matière</option>
              {matieres.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.nom}
                </option>
              ))}
            </select>

            <select
              className="border p-2 rounded"
              value={form.composante}
              onChange={(e) =>
                setForm({ ...form, composante: e.target.value })
              }
              disabled={
                !selectedMatiere ||
                selectedMatiere.type_evaluation === "DIRECTE"
              }
            >
              <option value="">Composante</option>
              {composantes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>

            <input
              type="number"
              className="border p-2 rounded col-span-2"
              value={form.valeur_max}
              onChange={(e) =>
                setForm({
                  ...form,
                  valeur_max: Number(e.target.value),
                })
              }
            />

            {/* ACTIONS */}
            <div className="col-span-2 flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setOpenModal(false)}
                className="px-4 py-2 border rounded"
              >
                Annuler
              </button>

              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Créer
              </button>
            </div>
          </form>
        </div>
      </div>
    )}

    </div>
    
  );
  
}