import { useEffect, useState } from "react";
import { Modal } from "../ui/Modal";
import { createBareme } from "../../api/baremes";
import { getClasses } from "../../api/classes";
import { getAnnees } from "../../api/annees";

interface Props {
  open: boolean;
  onClose: () => void;

  // CONTEXTE IMPOSÉ (un seul des deux)
  composanteId?: number;
  composanteNom?: string;

  matiereId?: number;
  matiereNom?: string;
}

export default function BaremeModal({
  open,
  onClose,
  composanteId,
  composanteNom,
  matiereId,
  matiereNom,
}: Props) {
  const [classes, setClasses] = useState<any[]>([]);
  const [annees, setAnnees] = useState<any[]>([]);

  const [form, setForm] = useState({
    classe: "",
    annee: "",
    valeur_max: 10,
  });

  useEffect(() => {
    if (!open) return;

    getAnnees().then(setAnnees);
  }, [open]);

  useEffect(() => {
    if (!form.annee) return;

    getClasses(Number(form.annee)).then(setClasses);
  }, [form.annee]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    await createBareme({
      classe: Number(form.classe),
      annee: Number(form.annee),
      valeur_max: form.valeur_max,
      composante: composanteId,
      matiere: matiereId,
    });

    onClose();
  };

  return (
    <Modal
      open={open}
      title={
        composanteId
          ? `Barème – ${composanteNom}`
          : `Barème – ${matiereNom}`
      }
      onClose={onClose}
    >
      <form
        onSubmit={submit}
        className="space-y-4"
      >
        {/* CONTEXTE */}
        <div className="text-sm text-gray-600">
          {composanteId && (
            <>Composante : <strong>{composanteNom}</strong></>
          )}
          {matiereId && (
            <>Matière : <strong>{matiereNom}</strong></>
          )}
        </div>

        <select
          className="border p-2 rounded w-full"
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

        <select
          className="border p-2 rounded w-full"
          value={form.annee}
          onChange={(e) =>
            setForm({ ...form, annee: e.target.value, classe: "" })
          }
          required
        >
          <option value="">Année scolaire</option>
          {annees.map((a) => (
            <option key={a.id} value={a.id}>
              {a.libelle}
            </option>
          ))}
        </select>

        <input
          type="number"
          min={1}
          className="border p-2 rounded w-full"
          value={form.valeur_max}
          onChange={(e) =>
            setForm({
              ...form,
              valeur_max: Number(e.target.value),
            })
          }
        />

        <div className="text-right">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Enregistrer le barème
          </button>
        </div>
      </form>
    </Modal>
  );
}
