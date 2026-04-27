import { useEffect, useState } from "react";
import {
  getAffectations,
  addAffectation,
  deleteAffectation,
} from "../../../api/affectations";
import { getClasses } from "../../../api/classes";
import type { Personnel } from "../../../api/personnel";
import { useAnnee } from "../../../context/AnneeContext";

interface Classe {
  id: number;
  nom: string;
}

interface Props {
  enseignant: Personnel;
  onClose: () => void;
}

export default function AffectationClasseModal({
  enseignant,
  onClose,
}: Props) {
  const [classes, setClasses] = useState<Classe[]>([]);
  const [affectations, setAffectations] = useState<any[]>([]);
  const [classeId, setClasseId] = useState<number | "">("");
  const { anneeId } = useAnnee();

  const load = async () => {
  if (!anneeId) return;

  const c = await getClasses(anneeId);
    setClasses(c);

    const a = await getAffectations(enseignant.id);
    setAffectations(a);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    if (!classeId) return;

    await addAffectation({
      enseignant: enseignant.id,
      classe: classeId,
    });

    setClasseId("");
    load();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white p-6 rounded w-[480px] space-y-4">
        <h2 className="text-lg font-semibold">
          Affectations de classes – {enseignant.username}
        </h2>

        {/* Ajout */}
        <div className="flex gap-2">
          <select
            className="border p-2 rounded flex-1"
            value={classeId}
            onChange={(e) =>
              setClasseId(Number(e.target.value))
            }
          >
            <option value="">Choisir une classe</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom}
              </option>
            ))}
          </select>

          <button
            className="bg-blue-600 text-white px-3 rounded"
            onClick={add}
          >
            Ajouter
          </button>
        </div>

        {/* Liste */}
        <ul className="space-y-2">
          {affectations.map((a) => (
            <li
              key={a.id}
              className="flex justify-between items-center border p-2 rounded"
            >
              <span>{a.classe_nom}</span>
              <button
                className="text-red-600 text-sm"
                onClick={() =>
                  deleteAffectation(a.id).then(load)
                }
              >
                Retirer
              </button>
            </li>
          ))}
        </ul>

        <div className="flex justify-end">
          <button
            className="border px-3 py-1 rounded"
            onClick={onClose}
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
