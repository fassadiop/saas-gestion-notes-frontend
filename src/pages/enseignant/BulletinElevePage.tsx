import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { DataTable } from "../../components/ui/DataTable";
import { getTrimestres, getBulletinEleve } from "../../api/enseignant";
import type { ColumnDef } from "@tanstack/react-table";
import type { Trimestre } from "../../api/enseignant";

/* =======================
   Types
======================= */

interface BulletinNote {
  id: number;
  composante: string;
  valeur: number;
}

interface Bulletin {
  id: number;
  eleve: {
    id: number;
    nom: string;
    prenom: string;
    classe: string;
  };
  total_points: number;
  total_max: number;
  moyenne_sur_10: number;
  rang: number;
  observation: string;
  statut: "PUBLIE";
  notes: BulletinNote[];
}

/* =======================
   Page
======================= */

export default function BulletinElevePage() {
  const { id } = useParams(); // eleve_id
  const eleveId = id ? Number(id) : null;

  const [trimestres, setTrimestres] = useState<Trimestre[]>([]);
  const [trimestreId, setTrimestreId] = useState<number | null>(null);

  const [bulletin, setBulletin] = useState<Bulletin | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /* =======================
     Chargement trimestres
  ======================= */

  useEffect(() => {
    getTrimestres().then((data) => {
      setTrimestres(data);
      if (data.length > 0) {
        setTrimestreId(data[0].id);
      }
    });
  }, []);

  /* =======================
     Chargement bulletin
  ======================= */

  useEffect(() => {
  if (!eleveId || !trimestreId) return;

  setLoading(true);
  setError(null);
  setBulletin(null);

  getBulletinEleve(eleveId, trimestreId)
    .then(setBulletin)
    .catch((err) => {
      if (err.response?.status === 404) {
        setError("Bulletin non publié pour ce trimestre.");
      } else if (err.response?.status === 403) {
        setError("Accès interdit à ce bulletin.");
      } else {
        setError("Erreur lors du chargement du bulletin.");
      }
    })
    .finally(() => setLoading(false));
}, [eleveId, trimestreId]);

  /* =======================
     Colonnes DataTable
  ======================= */

  const columns: ColumnDef<BulletinNote>[] = [
    {
      header: "Composante",
      accessorKey: "composante",
    },
    {
      header: "Note",
      accessorKey: "valeur",
    },
  ];

  /* =======================
     Render
  ======================= */

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">
        Bulletin scolaire
      </h1>

      {/* Sélecteur trimestre */}
      <div className="flex items-center gap-4">
        <label className="font-medium">
          Trimestre :
        </label>
        <select
          className="border rounded px-2 py-1"
          value={trimestreId ?? ""}
          onChange={(e) => setTrimestreId(Number(e.target.value))}
        >
          {trimestres.map((t) => (
            <option key={t.id} value={t.id}>
  Trimestre {t.numero}
            </option>
          ))}
        </select>
      </div>

      {/* États */}
      {loading && <p>Chargement du bulletin…</p>}

      {error && (
        <p className="text-red-600 font-medium">
          {error}
        </p>
      )}

      {/* Bulletin */}
      {bulletin && (
        <div className="space-y-6">
          {/* Infos élève */}
          <div className="border rounded p-4 bg-gray-50">
            <p>
              <strong>Élève :</strong>{" "}
              {bulletin.eleve.prenom} {bulletin.eleve.nom}
            </p>
            <p>
              <strong>Classe :</strong>{" "}
              {bulletin.eleve.classe}
            </p>
            <p>
              <strong>Statut :</strong>{" "}
              <span className="text-green-700 font-semibold">
                {bulletin.statut}
              </span>
            </p>
          </div>

          {/* Notes */}
          <DataTable<BulletinNote>
            columns={columns}
            data={bulletin.notes}
          />

          {/* Résumé */}
          <div className="border rounded p-4 bg-gray-50 space-y-1">
            <p>
              <strong>Total :</strong>{" "}
              {bulletin.total_points} / {bulletin.total_max}
            </p>
            <p>
              <strong>Moyenne /10 :</strong>{" "}
              {bulletin.moyenne_sur_10}
            </p>
            <p>
              <strong>Rang :</strong>{" "}
              {bulletin.rang}
            </p>
            <p>
              <strong>Appréciation :</strong>{" "}
              {bulletin.observation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
