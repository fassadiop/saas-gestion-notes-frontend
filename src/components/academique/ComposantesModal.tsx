// src/components/academique/ComposantesModal.tsx

import { useEffect, useState } from "react";
import { Modal } from "../ui/Modal";
import {
  getComposantes,
  createComposante,
} from "../../api/matieres";
import {
  deleteComposante,
  updateComposante,
} from "../../api/composantes";
import BaremeModal from "./BaremeModal";

/* =====================
   Types
===================== */
interface Matiere {
  id: number;
  nom: string;
  type_evaluation: "PAR_COMPOSANTE" | "DIRECTE";
}

interface Composante {
  id: number;
  nom: string;
  type: "RESSOURCE" | "COMPETENCE";
}

interface Props {
  open: boolean;
  onClose: () => void;
  matiere: Matiere | null;
  onCountChange: (count: number) => void;
}

export default function ComposantesModal({
  open,
  onClose,
  matiere,
  onCountChange,
}: Props) {
  const [composantes, setComposantes] =
    useState<Composante[]>([]);
  const [loading, setLoading] =
    useState<boolean>(false);

  const [editingId, setEditingId] =
    useState<number | null>(null);
  const [editForm, setEditForm] = useState<{
    nom: string;
    type: "RESSOURCE" | "COMPETENCE";
  }>({
    nom: "",
    type: "RESSOURCE",
  });

  // 🔹 Barèmes (par composante)
  const [openBaremeModal, setOpenBaremeModal] =
    useState(false);
  const [selectedComposante, setSelectedComposante] =
    useState<{ id: number; nom: string } | null>(null);

  const loadComposantes = async () => {
    if (!matiere) return;
    setLoading(true);
    const data = await getComposantes(matiere.id);
    setComposantes(data);
    onCountChange(data.length);
    setLoading(false);
  };

  useEffect(() => {
    if (open && matiere) {
      if (matiere.type_evaluation === "PAR_COMPOSANTE") {
        loadComposantes();
      } else {
        setComposantes([]);
        onCountChange(0);
      }
      setEditingId(null);
    }
  }, [open, matiere]);

  if (!matiere) return null;

  /* =====================
     CAS MATIÈRE DIRECTE
  ===================== */
  if (matiere.type_evaluation === "DIRECTE") {
    return (
      <>
        <Modal
          open={open}
          title={`Barème – ${matiere.nom}`}
          onClose={onClose}
        >
          <div className="space-y-4">

            <p className="text-sm text-gray-600">
              Cette matière est évaluée{" "}
              <strong>directement</strong>.
            </p>

            <p className="text-sm italic text-gray-500">
              Elle ne possède pas de composantes.
            </p>

            <button
              className="bg-purple-600 text-white px-4 py-2 rounded"
              onClick={() => setOpenBaremeModal(true)}
            >
              ⚙️ Définir le barème
            </button>

          </div>
        </Modal>

        {/* 🔥 BARÈME MATIÈRE DIRECTE */}
        <BaremeModal
          open={openBaremeModal}
          onClose={() => setOpenBaremeModal(false)}
          matiereId={matiere.id}
          matiereNom={matiere.nom}
        />
      </>
    );
  }

  /* =====================
     ACTIONS CRUD
  ===================== */
  const startEdit = (c: Composante) => {
    setEditingId(c.id);
    setEditForm({
      nom: c.nom,
      type: c.type,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEdit = async (id: number) => {
    await updateComposante(id, {
      nom: editForm.nom,
      type: editForm.type,
    });

    setEditingId(null);
    await loadComposantes();
  };

  return (
    <>
      <Modal
        open={open}
        title={`Composantes de ${matiere.nom}`}
        onClose={onClose}
      >
        <div className="space-y-4">
          {/* AJOUT */}
          <button
            type="button"
            className="bg-blue-600 text-white px-3 py-2 rounded"
            onClick={async () => {
              await createComposante({
                nom: "Nouvelle composante",
                type: "RESSOURCE",
                matiere: matiere.id,
              });
              loadComposantes();
            }}
          >
            ➕ Ajouter composante
          </button>

          {/* LISTE */}
          {loading ? (
            <p className="text-sm text-gray-500">
              Chargement…
            </p>
          ) : composantes.length === 0 ? (
            <p className="text-sm italic text-gray-500">
              Aucune composante pour cette matière
            </p>
          ) : (
            <ul className="space-y-2">
              {composantes.map((c) => (
                <li
                  key={c.id}
                  className="border rounded px-3 py-2"
                >
                  {editingId === c.id ? (
                    <div className="space-y-2">
                      <input
                        className="border px-2 py-1 rounded w-full"
                        value={editForm.nom}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            nom: e.target.value,
                          })
                        }
                      />

                      <select
                        className="border px-2 py-1 rounded w-full"
                        value={editForm.type}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            type: e.target
                              .value as
                              | "RESSOURCE"
                              | "COMPETENCE",
                          })
                        }
                      >
                        <option value="RESSOURCE">
                          Ressource
                        </option>
                        <option value="COMPETENCE">
                          Competence
                        </option>
                      </select>

                      <div className="flex gap-2">
                        <button
                          className="text-green-600 text-sm"
                          onClick={() =>
                            saveEdit(c.id)
                          }
                        >
                          ✔️ Enregistrer
                        </button>
                        <button
                          className="text-gray-500 text-sm"
                          onClick={cancelEdit}
                        >
                          Annuler
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-center">
                      <span>
                        {c.nom} ({c.type})
                      </span>
                      <div className="flex gap-3">
                        <button
                          className="text-purple-600 text-sm"
                          onClick={() => {
                            setSelectedComposante({
                              id: c.id,
                              nom: c.nom,
                            });
                            setOpenBaremeModal(true);
                          }}
                        >
                          Barèmes
                        </button>

                        <button
                          className="text-blue-600 text-sm"
                          onClick={() =>
                            startEdit(c)
                          }
                        >
                          Modifier
                        </button>

                        <button
                          className="text-red-600 text-sm"
                          onClick={async () => {
                            if (
                              window.confirm(
                                "Supprimer cette composante ?"
                              )
                            ) {
                              await deleteComposante(
                                c.id
                              );
                              loadComposantes();
                            }
                          }}
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </Modal>

      {/* MODAL BARÈME PAR COMPOSANTE */}
      <BaremeModal
        open={openBaremeModal}
        onClose={() => setOpenBaremeModal(false)}
        composanteId={selectedComposante?.id}
        composanteNom={selectedComposante?.nom}
      />
    </>
  );
}
