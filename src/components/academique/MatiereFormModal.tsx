import { useState } from "react";
import { Modal } from "../ui/Modal";
import { createMatiere } from "../../api/matieres";

interface Props {
  open: boolean;
  onClose: () => void;
  onCreated: () => void;
}

export default function MatiereFormModal({
  open,
  onClose,
  onCreated,
}: Props) {
  const [form, setForm] = useState({
    nom: "",
    ordre_affichage: 1,
    actif: true,
    type_evaluation: "PAR_COMPOSANTE" as
      | "PAR_COMPOSANTE"
      | "DIRECTE",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMatiere(form);
    onCreated();
    onClose();
  };

  return (
    <Modal
      open={open}
      title="Ajouter une matière"
      onClose={onClose}
    >
      <form
        onSubmit={submit}
        className="space-y-4"
      >
        <div>
          <label className="block text-sm font-medium">
            Nom de la matière
          </label>
          <input
            className="border rounded px-3 py-2 w-full"
            value={form.nom}
            onChange={(e) =>
              setForm({
                ...form,
                nom: e.target.value,
              })
            }
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Type d’évaluation
          </label>
          <select
            className="border rounded px-3 py-2 w-full"
            value={form.type_evaluation}
            onChange={(e) =>
              setForm({
                ...form,
                type_evaluation: e.target
                  .value as
                  | "PAR_COMPOSANTE"
                  | "DIRECTE",
              })
            }
          >
            <option value="PAR_COMPOSANTE">
              Par composante (Ressources / Compétence)
            </option>
            <option value="DIRECTE">
              Directe (une seule note)
            </option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">
            Ordre d’affichage
          </label>
          <input
            type="number"
            min={1}
            className="border rounded px-3 py-2 w-full"
            value={form.ordre_affichage}
            onChange={(e) =>
              setForm({
                ...form,
                ordre_affichage: Number(
                  e.target.value
                ),
              })
            }
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.actif}
            onChange={(e) =>
              setForm({
                ...form,
                actif: e.target.checked,
              })
            }
          />
          <span>Active</span>
        </div>

        <div className="text-right">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Enregistrer
          </button>
        </div>
      </form>
    </Modal>
  );
}
