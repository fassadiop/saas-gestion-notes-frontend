import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getClassesEnseignant } from "../../api/enseignant";
import type { Classe } from "../../api/enseignant";

export default function EnseignantDashboard() {
  const [classes, setClasses] = useState<Classe[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getClassesEnseignant()
      .then(setClasses)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement…</p>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">
        Tableau de bord enseignant
      </h1>

      {classes.length === 0 ? (
        <p className="text-gray-500">
          Aucune classe affectée.
        </p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {classes.map((c) => (
            <div
              key={c.id}
              className="border rounded p-4 cursor-pointer hover:bg-gray-50"
              onClick={() =>
                navigate(`/enseignant/classes/${c.id}/eleves`)
              }
            >
              <h2 className="font-semibold">{c.nom}</h2>
              <p className="text-sm text-gray-500">
                Voir les élèves
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
