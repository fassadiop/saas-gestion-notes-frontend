// src/pages/enseignant/NoteEditModal.tsx

import { useState } from "react";
import { saveNote } from "../../api/enseignant";
import type { Eleve } from "../../types/eleve";
import type { Composante } from "../../types/composante";

export default function NoteEditModal({
  eleve,
  composante,
  trimestreId,
  onClose,
  onSaved,
}: {
  eleve: Eleve;
  composante: Composante;
  trimestreId: number;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [valeur, setValeur] = useState<number | "">("");
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (valeur === "" || valeur < 0 || valeur > composante.bareme_max) {
      setError(`La note doit être entre 0 et ${composante.bareme_max}`);
      return;
    }

    await saveNote({
      eleve: eleve.id,
      composante: composante.id,
      trimestre: trimestreId,
      valeur,
    });

    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-4 rounded w-[400px] space-y-3">
        <h3 className="font-semibold">
          {eleve.nom_complet} – {composante.nom}
        </h3>

        <input
          type="number"
          max={composante.bareme_max}
          className="w-full border p-2 rounded"
          value={valeur}
          onChange={(e) => setValeur(Number(e.target.value))}
        />

        {error && <p className="text-red-600 text-sm">{error}</p>}

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Annuler</button>
          <button
            onClick={submit}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}
