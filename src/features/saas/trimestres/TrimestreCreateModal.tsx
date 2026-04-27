// src/features/saas/trimestres/TrimestreCreateModal.tsx

import { useEffect, useState } from "react";
import { createTrimestre } from "../../../api/trimestre";
import { getAnnees } from "../../../api/annees";

interface Props {
  numerosDisponibles: number[];
  onClose: () => void;
  onCreated: () => void;
}

export default function TrimestreCreateModal({
  numerosDisponibles,
  onClose,
  onCreated,
}: Props) {
  const [numero, setNumero] = useState(numerosDisponibles[0]);
  const [annee, setAnnee] = useState<number | "">("");
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [annees, setAnnees] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (numerosDisponibles.length > 0) {
      setNumero(numerosDisponibles[0]);
    }
  }, [numerosDisponibles]);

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

    await createTrimestre({
      numero,
      annee,
      date_debut: dateDebut,
      date_fin: dateFin,
    });

    setLoading(false);
    onCreated();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[420px] space-y-4">

        <h2 className="text-lg font-semibold">Créer un trimestre</h2>

        <form onSubmit={onSubmit} className="space-y-3">

          {/* NUMERO */}
          <select
            className="w-full border p-2 rounded"
            value={numero}
            onChange={(e) => setNumero(Number(e.target.value))}
          >
            {numerosDisponibles.map((n) => (
              <option key={n} value={n}>
                T{n}
              </option>
            ))}
          </select>

          {/* ANNEE */}
          <select
            className="w-full border p-2 rounded"
            value={annee}
            onChange={(e) => setAnnee(Number(e.target.value))}
            required
          >
            <option value="">Choisir une année</option>
            {annees.map((a) => (
              <option key={a.id} value={a.id}>
                {a.libelle}
              </option>
            ))}
          </select>

          {/* DATES */}
          <input
            type="date"
            className="w-full border p-2 rounded"
            value={dateDebut}
            onChange={(e) => setDateDebut(e.target.value)}
            required
          />

          <input
            type="date"
            className="w-full border p-2 rounded"
            value={dateFin}
            onChange={(e) => setDateFin(e.target.value)}
            required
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
              {loading ? "Création..." : "Créer"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}