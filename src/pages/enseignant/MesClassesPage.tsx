import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getClassesEnseignant } from "../../api/enseignant";
import type { Classe } from "../../api/enseignant";

export default function MesClassesPage() {
  const [classes, setClasses] = useState<Classe[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getClassesEnseignant().then(setClasses);
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Mes classes</h1>

      {classes.length === 0 && (
        <p className="text-gray-500">
          Aucune classe affectée.
        </p>
      )}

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
          </div>
        ))}
      </div>
    </div>
  );
}
