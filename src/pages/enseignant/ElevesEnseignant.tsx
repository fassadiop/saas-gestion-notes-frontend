import { useEffect, useState } from "react";
import { getElevesByClasse } from "../../api/enseignant";
import { Link, useParams } from "react-router-dom";
import type { Eleve } from "../../api/enseignant";

export default function ElevesEnseignant() {
  const [eleves, setEleves] = useState<Eleve[]>([]);

  const { classeId } = useParams<{ classeId: string }>(); // 🔥 typé

  useEffect(() => {
    if (classeId) {
      getElevesByClasse(Number(classeId)).then(setEleves);
    }
  }, [classeId]);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Mes élèves</h1>

      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 text-left">Matricule</th>
            <th className="p-2">Nom</th>
            <th className="p-2">Prénom</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {eleves.map((e) => (
            <tr key={e.id} className="border-t">
              <td className="p-2">{e.matricule}</td>
              <td className="p-2 text-center">{e.nom}</td>
              <td className="p-2 text-center">{e.prenom}</td>
              <td className="p-2 text-center">
                <Link
                  to={`/enseignant/eleves/${e.id}/notes`}
                  className="text-blue-600 hover:underline"
                >
                  Saisir notes
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}