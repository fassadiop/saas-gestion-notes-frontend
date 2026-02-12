import { useEffect, useState } from "react";
import { createBareme } from "../../../services/baremes.api";
import { getMatieres } from "../../../services/matieres.api";
import { getComposantes } from "../../../services/composantes.api";

interface Matiere {
  id: number;
  nom: string;
}

interface Composante {
  id: number;
  nom: string;
  type: string;
}

interface Props {
  classeId: number;
  anneeId: number;
  onClose: () => void;
  onCreated: () => void;
}

export default function BaremeCreateModal({
  classeId,
  anneeId,
  onClose,
  onCreated,
}: Props) {
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [composantes, setComposantes] = useState<Composante[]>([]);

  const [matiereId, setMatiereId] = useState<number | "">("");
  const [composanteId, setComposanteId] = useState<number | "">("");
  const [valeurMax, setValeurMax] = useState<number>(20);

  useEffect(() => {
    getMatieres().then(setMatieres);
  }, []);

  useEffect(() => {
    if (matiereId) {
      getComposantes(matiereId).then(setComposantes);
    }
  }, [matiereId]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!composanteId) return;

    await createBareme({
      classe: classeId,
      annee: anneeId,
      composante: composanteId,
      valeur_max: valeurMax,
    });

    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[420px] space-y-4">
        <h2 className="text-lg font-semibold">
          Ajouter un barème
        </h2>

        <form onSubmit={onSubmit} className="space-y-3">
          <select
            className="w-full border p-2 rounded"
            value={matiereId}
            onChange={(e) =>
              setMatiereId(Number(e.target.value))
            }
            required
          >
            <option value="">-- Matière --</option>
            {matieres.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nom}
              </option>
            ))}
          </select>

          <select
            className="w-full border p-2 rounded"
            value={composanteId}
            onChange={(e) =>
              setComposanteId(Number(e.target.value))
            }
            required
          >
            <option value="">-- Composante --</option>
            {composantes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nom} ({c.type})
              </option>
            ))}
          </select>

          <input
            type="number"
            className="w-full border p-2 rounded"
            value={valeurMax}
            onChange={(e) =>
              setValeurMax(Number(e.target.value))
            }
            min={1}
            required
          />

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              className="border px-3 py-1 rounded"
              onClick={onClose}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
