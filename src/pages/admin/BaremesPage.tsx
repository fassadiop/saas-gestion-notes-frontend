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
  const [classes, setClasses] = useState<any[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [composantes, setComposantes] = useState<any[]>([]);
  const [annees, setAnnees] = useState<any[]>([]);
  const [baremes, setBaremes] = useState<Bareme[]>([]);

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

  /* =========================
     Chargements initiaux
  ========================== */
  const loadBaremes = async () => {
    const data = await getBaremes();
    setBaremes(data);
  };

  useEffect(() => {
    getClasses().then(setClasses);
    getMatieres().then(setMatieres);
    getAnnees().then(setAnnees);
    loadBaremes();
  }, []);

  /* =========================
     Chargement composantes
     UNIQUEMENT si PAR_COMPOSANTE
  ========================== */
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

  /* =========================
     Création
  ========================== */
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedMatiere) return;

    await createBareme({
      classe: Number(form.classe),
      annee: Number(form.annee),
      valeur_max: form.valeur_max,

      // 🔑 NOUVELLE LOGIQUE
      matiere:
        selectedMatiere.type_evaluation === "DIRECTE"
          ? Number(form.matiere)
          : undefined,

      composante:
        selectedMatiere.type_evaluation === "PAR_COMPOSANTE"
          ? Number(form.composante)
          : undefined,
    });

    alert("Barème créé avec succès ✔️");
    loadBaremes();
  };

  /* =========================
     DataTable
  ========================== */
  const columns: ColumnDef<Bareme>[] = [
    {
      header: "Classe",
      accessorKey: "classe_nom",
    },
    {
      header: "Matière",
      accessorKey: "matiere_nom",
    },
    {
      header: "Type",
      cell: ({ row }) =>
        row.original.composante_nom ? (
          <span className="text-blue-600 font-medium">
            Par composante
          </span>
        ) : (
          <span className="text-green-600 font-medium">
            Directe
          </span>
        ),
    },
    {
      header: "Composante",
      cell: ({ row }) =>
        row.original.composante_nom ? (
          row.original.composante_nom
        ) : (
          <span className="italic text-gray-400">
            —
          </span>
        ),
    },
    {
      header: "Année",
      accessorKey: "annee_nom",
    },
    {
      header: "Max",
      accessorKey: "valeur_max",
    },
    {
      header: "Actions",
      cell: ({ row }) => (
        <button
          className="text-red-600 underline"
          onClick={async () => {
            if (confirm("Supprimer ce barème ?")) {
              await deleteBareme(row.original.id);
              loadBaremes();
            }
          }}
        >
          Supprimer
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">
        Gestion des barèmes
      </h1>

      {/* FORMULAIRE */}
      <form
        onSubmit={submit}
        className="bg-white p-4 shadow rounded space-y-4"
      >
        <div className="grid grid-cols-5 gap-4">
          {/* CLASSE */}
          <select
            className="border p-2 rounded"
            value={form.classe}
            onChange={(e) =>
              setForm({ ...form, classe: e.target.value })
            }
            required
          >
            <option value="">Classe</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </select>

          {/* MATIÈRE */}
          <select
            className="border p-2 rounded"
            value={form.matiere}
            onChange={(e) =>
              setForm({ ...form, matiere: e.target.value })
            }
            required
          >
            <option value="">Matière</option>
            {matieres.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nom}
              </option>
            ))}
          </select>

          {/* COMPOSANTE (CONDITIONNELLE) */}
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
            required={
              selectedMatiere?.type_evaluation ===
              "PAR_COMPOSANTE"
            }
          >
            <option value="">
              {selectedMatiere?.type_evaluation === "DIRECTE"
                ? "— matière directe —"
                : "Composante"}
            </option>
            {composantes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom} ({c.type})
              </option>
            ))}
          </select>

          {/* ANNÉE */}
          <select
            className="border p-2 rounded"
            value={form.annee}
            onChange={(e) =>
              setForm({ ...form, annee: e.target.value })
            }
            required
          >
            <option value="">Année</option>
            {annees.map((a) => (
              <option key={a.id} value={a.id}>
                {a.libelle}
              </option>
            ))}
          </select>

          {/* VALEUR MAX */}
          <input
            type="number"
            min={1}
            className="border p-2 rounded"
            value={form.valeur_max}
            onChange={(e) =>
              setForm({
                ...form,
                valeur_max: Number(e.target.value),
              })
            }
          />
        </div>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Créer le barème
        </button>
      </form>

      {/* LISTE */}
      <DataTable
        columns={columns}
        data={baremes}
      />
    </div>
  );
}
