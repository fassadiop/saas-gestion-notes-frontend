import { useEffect, useState } from "react";
import { createClasse } from "../../../services/classes.api";
import { getAnnees } from "../../../services/annees.api";

interface AnneeScolaire {
  id: number;
  libelle: string;
}

interface Props {
  onClose: () => void;
  onCreated: () => void;
}

export default function ClasseCreateModal({
  onClose,
  onCreated,
}: Props) {
  const [nom, setNom] = useState("");
  const [niveau, setNiveau] = useState("");
  const [anneeId, setAnneeId] = useState<number | "">("");
  const [annees, setAnnees] = useState<AnneeScolaire[]>([]);

  useEffect(() => {
    getAnnees().then(setAnnees);
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (anneeId === "") return;

    await createClasse({
      nom,
      niveau,
      annee: anneeId,
    });

    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[420px] space-y-4">
        <h2 className="text-lg font-semibold">
          Ajouter une classe
        </h2>

        <form onSubmit={onSubmit} className="space-y-3">
          <input
            className="w-full border p-2 rounded"
            placeholder="Nom de la classe (ex: 6e A)"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />

          <input
            className="w-full border p-2 rounded"
            placeholder="Niveau (ex: 6e)"
            value={niveau}
            onChange={(e) => setNiveau(e.target.value)}
            required
          />

          <select
            className="w-full border p-2 rounded"
            value={anneeId}
            onChange={(e) =>
              setAnneeId(Number(e.target.value))
            }
            required
          >
            <option value="">
              -- Sélectionner l’année scolaire --
            </option>
            {annees.map((a) => (
              <option key={a.id} value={a.id}>
                {a.libelle}
              </option>
            ))}
          </select>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="px-3 py-1 border rounded"
              onClick={onClose}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-3 py-1 bg-blue-600 text-white rounded"
            >
              Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
