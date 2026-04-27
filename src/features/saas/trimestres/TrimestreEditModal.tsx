// src/features/saas/trimestres/TrimestreEditModal.tsx

import { useEffect, useState } from "react";
import { updateTrimestre } from "../../../api/trimestre";
import { getAnnees } from "../../../api/annees";

export default function TrimestreEditModal({
  trimestre,
  onClose,
  onSaved,
}: any) {
  const [numero, setNumero] = useState(trimestre.numero);
  const [annee, setAnnee] = useState(trimestre.annee);
  const [dateDebut, setDateDebut] = useState(trimestre.date_debut);
  const [dateFin, setDateFin] = useState(trimestre.date_fin);
  const [annees, setAnnees] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getAnnees().then(setAnnees);
  }, []);

  const onSubmit = async (e: any) => {
    e.preventDefault();

    if (dateFin <= dateDebut) {
      alert("La date de fin doit être après la date de début");
      return;
    }

    setLoading(true);

    await updateTrimestre(trimestre.id, {
      numero,
      annee,
      date_debut: dateDebut,
      date_fin: dateFin,
    });

    setLoading(false);
    onSaved();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[420px] space-y-4">

        <h2 className="text-lg font-semibold">Modifier le trimestre</h2>

        <form onSubmit={onSubmit} className="space-y-3">

          {/* NUMERO */}
          <select
            className="w-full border p-2 rounded"
            value={numero}
            onChange={(e) => setNumero(Number(e.target.value))}
          >
            <option value={1}>1er trimestre</option>
            <option value={2}>2e trimestre</option>
            <option value={3}>3e trimestre</option>
          </select>

          {/* ANNEE */}
          <select
            className="w-full border p-2 rounded"
            value={annee}
            onChange={(e) => setAnnee(e.target.value)}
          >
            {annees.map((a) => (
              <option key={a.id} value={a.id}>
                {a.nom}
              </option>
            ))}
          </select>

          {/* DATES */}
          <input
            type="date"
            className="w-full border p-2 rounded"
            value={dateDebut}
            onChange={(e) => setDateDebut(e.target.value)}
          />

          <input
            type="date"
            className="w-full border p-2 rounded"
            value={dateFin}
            onChange={(e) => setDateFin(e.target.value)}
          />

          {/* ACTIONS */}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="border px-3 py-1 rounded"
            >
              Annuler
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              {loading ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}