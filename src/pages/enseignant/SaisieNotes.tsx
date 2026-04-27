// src/pages/enseignant/SaisieNotes.tsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getTrimestres,
  getNotesEleve,
  saveNote,
  getEleve,
} from "../../api/enseignant";
import type {
  ComposanteNote,
  Trimestre,
  NoteDirecte,
} from "../../api/enseignant";
import {
  validerBulletinEnseignant,
  exporterBulletinPdf,
} from "../../api/bulletins";

type Statut =
  | "BROUILLON"
  | "VALIDE_ENSEIGNANT"
  | "PUBLIE";

/* =========================
   LIGNE PREMIUM SAFE
========================= */
function NoteRow({
  composante,
  value,
  onChange,
  onBlur,
  disabled,
}: {
  composante: ComposanteNote;
  value: number | "";
  onChange: (v: number | "") => void;
  onBlur: () => void;
  disabled: boolean;
}) {
  const isFilled = value !== "";

  return (
    <tr className="border-b hover:bg-blue-50 transition">
      {/* Composante */}
      <td className="px-4 py-3 w-3/5">
        <div className="font-medium">
          {composante.composante_nom}
        </div>
        <div className="text-xs text-gray-400">
          {composante.type}
        </div>
      </td>

      {/* Input */}
      <td className="px-4 py-3 text-center w-1/5">
        <input
          type="number"
          min={0}
          max={composante.valeur_max}
          value={value}
          disabled={disabled}
          onChange={(e) => {
            const v = e.target.value;
            onChange(v === "" ? "" : Number(v));
          }}
          onBlur={onBlur}
          className={`w-20 h-10 text-center border rounded-lg font-semibold transition
            ${disabled ? "bg-gray-100" : ""}
            ${isFilled ? "border-blue-500 bg-blue-50" : "border-gray-300"}
            focus:ring-2 focus:ring-blue-400 outline-none`}
        />
      </td>

      {/* Max */}
      <td className="px-4 py-3 text-center text-gray-500">
        / {composante.valeur_max}
      </td>
    </tr>
  );
}

/* =========================
   BADGE STATUT SAFE
========================= */
function StatusBadge({ statut }: { statut: Statut | null }) {
  if (!statut) return null;

  const map = {
    BROUILLON: "bg-yellow-100 text-yellow-700",
    VALIDE_ENSEIGNANT: "bg-blue-100 text-blue-700",
    PUBLIE: "bg-green-100 text-green-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-sm font-medium ${map[statut]}`}
    >
      {statut.replace("_", " ")}
    </span>
  );
}

export default function SaisieNotes() {
  const { eleveId } = useParams<{ eleveId: string }>();
  const [eleveNom, setEleveNom] = useState("");

  const [trimestres, setTrimestres] = useState<Trimestre[]>([]);
  const [trimestreId, setTrimestreId] = useState<number | null>(null);

  const [notes, setNotes] = useState<ComposanteNote[]>([]);
  const [noteDirecte, setNoteDirecte] = useState<NoteDirecte[]>([]);
  const [bulletinId, setBulletinId] = useState<number | null>(null);
  const [statut, setStatut] = useState<Statut | null>(null);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [localValues, setLocalValues] =
    useState<Record<string, number | "">>({});

  useEffect(() => {
    if (!eleveId) return;

    getEleve(Number(eleveId)).then((data) => {
      setEleveNom(data.nom_complet);
    });
  }, [eleveId]);

  useEffect(() => {
    getTrimestres().then((data) => {
      setTrimestres(data);

      if (data.length > 0) {
        const first = data[0];
        setTrimestreId(first.id);
        loadNotes(first.id);
      }
    });
  }, []);

  const loadNotes = async (tid: number) => {
    if (!eleveId) return;

    setLoading(true);

    const res = await getNotesEleve(Number(eleveId), tid);

    setNotes(res.notes ?? []);
    setNoteDirecte(res.note_directe ?? []);
    setBulletinId(res.bulletin_id);
    setStatut(res.statut);

    const values: Record<string, number | ""> = {};
    res.notes?.forEach((n) => {
      values[`comp-${n.composante_id}`] = n.valeur ?? "";
    });

    res.note_directe.forEach((n: NoteDirecte) => {
      values[`mat-${n.matiere_id}`] = n.valeur ?? "";
    });

    setLocalValues(values);
    setLoading(false);
  };

  const handleBlurComposante = async (id: number) => {
    if (!eleveId || !trimestreId) return;
    if (statut !== "BROUILLON") return;

    const valeur = localValues[`comp-${id}`];
    if (valeur === "") return;

    if (saving) return;

    setSaving(true);
    try {
      await saveNote({
        eleve: Number(eleveId),
        composante: id,
        trimestre: trimestreId,
        valeur: Number(valeur),
      });
    } finally {
      setSaving(false);
    }
  };

  const validerBulletin = async () => {
    if (!bulletinId) return;
    await validerBulletinEnseignant(bulletinId);
    setStatut("VALIDE_ENSEIGNANT");
  };

  const telechargerPdf = async () => {
    if (!bulletinId) return;
    const blob = await exporterBulletinPdf(bulletinId);
    window.open(URL.createObjectURL(blob));
  };

  const notesComposantes = notes;

  const notesParMatiere: Record<string, ComposanteNote[]> =
    notesComposantes.reduce((acc, note) => {
      const matiere = note.matiere_nom;
      if (!acc[matiere]) acc[matiere] = [];
      acc[matiere].push(note);
      return acc;
    }, {} as Record<string, ComposanteNote[]>);


  // ================= DIRECTES PAR MATIÈRE =================
  const directesParMatiere: Record<string, NoteDirecte[]> = {};

  noteDirecte.forEach((n: NoteDirecte) => {
    if (!directesParMatiere[n.matiere_nom]) {
      directesParMatiere[n.matiere_nom] = [];
    }
    directesParMatiere[n.matiere_nom].push(n);
  });

  // ================= UNION DES MATIÈRES =================
  const toutesMatieres = new Set<string>([
    ...Object.keys(notesParMatiere),
    ...Object.keys(directesParMatiere),
  ]);

  return (
    <div className="space-y-6 p-6">

      {/* HEADER */}
      <div className="flex items-center justify-between gap-4">

        {/* LEFT */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => window.history.back()}
            className="px-3 py-2 rounded-lg bg-blue-200 hover:bg-blue-300 text-sm"
          >
            ← Retour
          </button>

          <div>
            <h1 className="text-2xl font-bold">
              Saisie des notes
            </h1>

            {/* 👇 NOM ÉLÈVE MIS EN VALEUR */}
            <p className="text-lg font-semibold text-blue-600">
              {eleveNom || `Élève #${eleveId}`}
            </p>
          </div>
        </div>

        {/* RIGHT */}
        <StatusBadge statut={statut} />

      </div>

      {/* TRIMESTRE */}
      <select
        value={trimestreId ?? ""}
        onChange={(e) => {
          const id = Number(e.target.value);
          setTrimestreId(id);
          loadNotes(id);
        }}
        className="px-4 py-2 border rounded-lg shadow-sm"
      >
        {trimestres.map((t) => (
          <option key={t.id} value={t.id}>
            Trimestre {t.numero}
          </option>
        ))}
      </select>

      {/* LOADING */}
      {loading && (
        <div className="text-center text-gray-500 py-6">
          Chargement des notes...
        </div>
      )}

      {/* ================= TABLES UNIFIÉES ================= */}
      {!loading &&
        [...toutesMatieres].map((matiere) => {
          const composantes = notesParMatiere[matiere] || [];
          const directes = directesParMatiere[matiere] || [];

          return (
            <div
              key={matiere}
              className="bg-white rounded-2xl border shadow-sm overflow-hidden"
            >
              {/* HEADER MATIÈRE */}
              <div className="px-5 py-3 bg-gray-50 border-b">
                <h3 className="font-semibold">{matiere}</h3>
              </div>

              {/* TABLE */}
              <table className="w-full table-fixed">
                <thead className="bg-gray-100 text-sm">
                  <tr>
                    <th className="px-4 py-2 text-left w-3/5">
                      Composante
                    </th>
                    <th className="px-4 py-2 text-center w-1/5">
                      Note
                    </th>
                    <th className="px-4 py-2 text-center w-1/5">
                      Max
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {/* ================= COMPOSANTES ================= */}
                  {composantes.map((c) => (
                    <NoteRow
                      key={`comp-${c.composante_id}`}
                      composante={c}
                      value={localValues[`comp-${c.composante_id}`] ?? ""}
                      disabled={statut !== "BROUILLON"}
                      onChange={(v) =>
                        setLocalValues((prev) => ({
                          ...prev,
                          [`comp-${c.composante_id}`]: v,
                        }))
                      }
                      onBlur={() =>
                        handleBlurComposante(c.composante_id)
                      }
                    />
                  ))}

                  {/* ================= NOTES DIRECTES ================= */}
                  {directes.map((n) => (
                    <tr
                      key={`direct-${n.matiere_id}`}
                      className="border-t bg-blue-50"
                    >
                      {/* LIBELLÉ */}
                      <td className="px-4 py-3 w-3/5">
                        <div className="font-medium">
                          {n.matiere_nom}
                        </div>
                        <div className="text-xs text-blue-600">
                          Note directe
                        </div>
                      </td>

                      {/* INPUT */}
                      <td className="px-4 py-3 text-center w-1/5">
                        <input
                          type="number"
                          min={0}
                          max={n.valeur_max}
                          value={localValues[`mat-${n.matiere_id}`] ?? ""}
                          disabled={statut !== "BROUILLON"}
                          onChange={(e) => {
                            const v = e.target.value;
                            setLocalValues((prev) => ({
                              ...prev,
                              [`mat-${n.matiere_id}`]:
                                v === "" ? "" : Number(v),
                            }));
                          }}
                          onBlur={async () => {
                            const valeur =
                              localValues[`mat-${n.matiere_id}`];

                            if (
                              valeur === "" ||
                              !trimestreId
                            )
                              return;

                            await saveNote({
                              eleve: Number(eleveId),
                              matiere: n.matiere_id,
                              trimestre: trimestreId,
                              valeur: Number(valeur),
                            });
                          }}
                          className="w-20 h-10 text-center border rounded-lg font-semibold"
                        />
                      </td>

                      {/* MAX */}
                      <td className="px-4 py-3 text-center text-gray-500 w-1/5">
                        / {n.valeur_max}
                      </td>
                    </tr>
                  ))}

                  {/* ================= CAS VIDE ================= */}
                  {composantes.length === 0 &&
                    directes.length === 0 && (
                      <tr>
                        <td
                          colSpan={3}
                          className="text-center py-4 text-gray-400"
                        >
                          Aucune évaluation disponible
                        </td>
                      </tr>
                    )}
                </tbody>
              </table>
            </div>
          );
        })}

      {/* ACTIONS */}
      <div className="flex gap-4 pt-4">

        {statut === "BROUILLON" && (
          <button
            onClick={validerBulletin}
            className="px-5 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700"
          >
            Valider le bulletin
          </button>
        )}

        {statut === "PUBLIE" && (
          <button
            onClick={telechargerPdf}
            className="px-5 py-3 border rounded-xl hover:bg-gray-100"
          >
            Télécharger PDF
          </button>
        )}

      </div>
    </div>
  );
}