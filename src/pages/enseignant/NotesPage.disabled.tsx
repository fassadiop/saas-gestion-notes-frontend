// src/pages/enseignant/NotesPage.tsx

import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import { getClasses } from "../../services/classes.api";
import type { Classe } from "../../services/classes.api";
import { getMatieres } from "../../services/matieres.api";
import type { Matiere } from "../../services/matieres.api";
import {
  getTrimestres,
  getComposantesBarmees,
} from "../../services/enseignant.api";
import type { Composante } from "../../services/enseignant.api";
import NoteEditModal from "./NoteEditModal";

export interface Eleve {
  id: number;
  nom_complet: string;
}

export default function NotesEnseignantPage() {
  const [classes, setClasses] = useState<Classe[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [trimestres, setTrimestres] = useState<any[]>([]);
  const [eleves, setEleves] = useState<Eleve[]>([]);
  const [composantes, setComposantes] = useState<Composante[]>([]);

  const [classeId, setClasseId] = useState<number | "">("");
  const [matiereId, setMatiereId] = useState<number | "">("");
  const [trimestreId, setTrimestreId] = useState<number | "">("");
  const [editing, setEditing] = useState<{
    eleve: Eleve;
    composante: Composante;
  } | null>(null);

  useEffect(() => {
    getClasses().then(setClasses);
    getMatieres().then(setMatieres);
    getTrimestres().then(setTrimestres);
  }, []);

  useEffect(() => {
    if (classeId && matiereId) {
      getComposantesBarmees(classeId, matiereId).then(
        setComposantes
      );
    }
  }, [classeId, matiereId]);

  /* ⚠️ eleves : supposé via /api/eleves/?classe= */
  useEffect(() => {
    if (classeId) {
      fetch(`/api/eleves/?classe=${classeId}`)
        .then((r) => r.json())
        .then(setEleves);
    }
  }, [classeId]);

  const columns = [
    {
        header: "Élève",
        accessor: (e: Eleve) => e.nom_complet,
    },
    ...composantes.map((c) => ({
        header: c.nom,
        accessor: (e: Eleve) => (
        <button
            className="px-2 py-1 border rounded text-sm"
            onClick={() =>
            setEditing({ eleve: e, composante: c })
            }
        >
            Saisir
        </button>
        ),
    })),
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">
        Saisie des notes
      </h1>

      {/* Sélecteurs */}
      <div className="flex gap-4">
        <select
          value={classeId}
          onChange={(e) =>
            setClasseId(Number(e.target.value))
          }
          className="border p-2 rounded"
        >
          <option value="">Classe</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom}
            </option>
          ))}
        </select>

        <select
          value={trimestreId}
          onChange={(e) =>
            setTrimestreId(Number(e.target.value))
          }
          className="border p-2 rounded"
        >
          <option value="">Trimestre</option>
          {trimestres.map((t) => (
            <option key={t.id} value={t.id}>
              Trimestre {t.numero}
            </option>
          ))}
        </select>

        <select
          value={matiereId}
          onChange={(e) =>
            setMatiereId(Number(e.target.value))
          }
          className="border p-2 rounded"
        >
          <option value="">Matière</option>
          {matieres.map((m) => (
            <option key={m.id} value={m.id}>
              {m.nom}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      {classeId && trimestreId && composantes.length > 0 && (
        <DataTable columns={columns} data={eleves} />
      )}
      {editing && trimestreId && (
    <NoteEditModal
        eleve={editing.eleve}
        composante={editing.composante}
        trimestreId={trimestreId as number}
        onClose={() => setEditing(null)}
        onSaved={() => setEditing(null)}
    />
    )}
    </div>
  );
}
