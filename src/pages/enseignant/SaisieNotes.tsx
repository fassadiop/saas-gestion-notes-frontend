// src/pages/enseignant/SaisieNotes.tsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  getTrimestres,
  getNotesEleve,
  saveNote,
} from "../../api/enseignant";
import type {
  ComposanteNote,
  Trimestre,
} from "../../api/enseignant";
import {
  validerBulletinEnseignant,
  exporterBulletinPdf,
} from "../../api/bulletins";

type Statut =
  | "BROUILLON"
  | "VALIDE_ENSEIGNANT"
  | "PUBLIE";

export default function SaisieNotes() {
  const { eleveId } = useParams<{ eleveId: string }>();
  const [trimestres, setTrimestres] =
    useState<Trimestre[]>([]);
  const [trimestreId, setTrimestreId] =
    useState<number | null>(null);

  const [notes, setNotes] =
    useState<ComposanteNote[]>([]);

  // 🔹 NOUVEAU : note matière directe
  const [noteDirecte] =
    useState<{
      matiere_id: number;
      matiere_nom: string;
      valeur: number | null;
      valeur_max: number;
    } | null>(null);

  const [bulletinId, setBulletinId] =
    useState<number | null>(null);
  const [statut, setStatut] =
    useState<Statut | null>(null);

  const [loading, setLoading] =
    useState(false);

  /**
   * 🔑 Stockage local (composantes OU note directe)
   */
  const [localValues, setLocalValues] =
    useState<Record<number, number | "">>(
      {}
    );
  const [localDirecte, setLocalDirecte] =
    useState<number | "">("");

  /* =========================
     CHARGEMENT DES TRIMESTRES
  ========================= */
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

  /* =========================
     CHARGEMENT DES NOTES
  ========================= */
  const loadNotes = async (tid: number) => {
    if (!eleveId) return;

    setLoading(true);

    const res = await getNotesEleve(Number(eleveId), tid);

    setNotes(res.notes ?? []);
    setBulletinId(res.bulletin_id);
    setStatut(res.statut);

    const values: Record<number, number | ""> = {};
    res.notes?.forEach((n) => {
      values[n.composante_id] = n.valeur ?? "";
    });
    setLocalValues(values);

    setLoading(false);
  };

  /* =========================
     SAUVEGARDE AU BLUR
  ========================= */
  const handleBlurComposante = async (composanteId: number) => {
    if (!eleveId || !trimestreId) return;
    if (statut !== "BROUILLON") return;

    const valeur = localValues[composanteId];
    if (valeur === "") return;

    await saveNote({
      eleve: Number(eleveId),
      composante: composanteId,
      trimestre: trimestreId,
      valeur: Number(valeur),
    });
  };

  const handleBlurDirecte = async () => {
    if (
      !eleveId ||
      !trimestreId ||
      !noteDirecte
    )
      return;
    if (statut !== "BROUILLON") return;
    if (localDirecte === "") return;

    await saveNote({
      eleve: Number(eleveId),
      matiere: noteDirecte.matiere_id,
      trimestre: trimestreId,
      valeur: Number(localDirecte),
    });
  };

  /* =========================
     ACTIONS BULLETIN
  ========================= */
  const validerBulletin = async () => {
    if (!bulletinId) return;
    await validerBulletinEnseignant(
      bulletinId
    );
    setStatut("VALIDE_ENSEIGNANT");
  };

  const telechargerPdf = async () => {
    if (!bulletinId) return;
    const blob =
      await exporterBulletinPdf(bulletinId);
    window.open(URL.createObjectURL(blob));
  };

  const canShowTable =
    !!trimestreId && !loading;

  const notesParMatiere: Record<string, ComposanteNote[]> =
  notes.reduce((acc, note) => {
    const matiere = note.matiere_nom;
    if (!acc[matiere]) acc[matiere] = [];
    acc[matiere].push(note);
    return acc;
  }, {} as Record<string, ComposanteNote[]>);

  /* =========================
     RENDU
  ========================= */
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">
        Saisie des notes
      </h1>

      {/* TRIMESTRE */}
      <div>
        <label className="mr-2 font-medium">
          Trimestre :
        </label>
        <select
          className="border p-2 rounded"
          value={trimestreId ?? ""}
          onChange={(e) => {
            const id = Number(
              e.target.value
            );
            if (!id) return;
            setTrimestreId(id);
            loadNotes(id);
          }}
        >
          <option value="">
            -- Choisir --
          </option>
          {trimestres.map((t) => (
            <option
              key={t.id}
              value={t.id}
            >
              Trimestre {t.numero}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Chargement…</p>}

      {/* =====================
          CAS PAR COMPOSANTE
      ===================== */}
      {canShowTable &&
        notes.length > 0 && (
          <table className="w-full bg-white shadow rounded">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 text-left">
                  Matière
                </th>
                <th className="p-2">
                  Composante
                </th>
                <th className="p-2">
                  Note
                </th>
                <th className="p-2">
                  Note sur
                </th>
              </tr>
            </thead>
            <tbody>
            {Object.entries(notesParMatiere).map(
              ([matiere, composantes]) => (
                <tr key={matiere}>
                  <td colSpan={4} className="p-0">
                    <table className="w-full">
                      <tbody>
                        <tr className="bg-gray-100 font-semibold">
                          <td colSpan={4} className="p-2">
                            {matiere}
                          </td>
                        </tr>

                        {composantes.map((n) => (
                          <tr key={n.composante_id}>
                            <td className="p-2 pl-6">
                              {n.composante_nom}
                            </td>
                            <td className="p-2">
                              {n.type}
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                min={0}
                                max={n.valeur_max}
                                disabled={statut !== "BROUILLON"}
                                value={localValues[n.composante_id] ?? ""}
                                onChange={(e) => {
                                  const v = e.target.value;
                                  setLocalValues((prev) => ({
                                    ...prev,
                                    [n.composante_id]:
                                      v === "" ? "" : Number(v),
                                  }));
                                }}
                                onBlur={() =>
                                  handleBlurComposante(n.composante_id)
                                }
                                className="border p-1 w-20 text-center"
                              />
                            </td>
                            <td className="p-2 text-center">
                              / {n.valeur_max}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </td>
                </tr>
              )
            )}
          </tbody>
          </table>
        )}

      {/* =====================
          CAS MATIÈRE DIRECTE
      ===================== */}
      {canShowTable &&
        noteDirecte && (
          <div className="bg-white shadow rounded p-4 space-y-4">
            <h3 className="font-semibold">
              {noteDirecte.matiere_nom}
            </h3>

            <div className="flex items-center gap-4">
              <input
                type="number"
                min={0}
                max={
                  noteDirecte.valeur_max
                }
                disabled={
                  statut !==
                  "BROUILLON"
                }
                value={localDirecte}
                onChange={(e) =>
                  setLocalDirecte(
                    e.target.value ===
                      ""
                      ? ""
                      : Number(
                          e.target
                            .value
                        )
                  )
                }
                onBlur={
                  handleBlurDirecte
                }
                className="border p-2 w-24"
              />
              <span>
                /{" "}
                {
                  noteDirecte.valeur_max
                }
              </span>
            </div>
          </div>
        )}

      {/* ACTIONS */}
      {statut === "BROUILLON" &&
        (notes.length > 0 ||
          noteDirecte) && (
          <button
            className="bg-green-600 text-white px-4 py-2 rounded"
            onClick={validerBulletin}
          >
            Valider le bulletin
          </button>
        )}

      {statut === "PUBLIE" && (
        <button
          className="border px-4 py-2 rounded"
          onClick={telechargerPdf}
        >
          Télécharger le PDF
        </button>
      )}
    </div>
  );
}
