import { useEffect, useState } from "react";
import {
  getParentBulletins,
  downloadBulletinPdf,
  type BulletinParent,
} from "../../api/parent";
import { Fragment } from "react";

export default function BulletinsParentPage() {
  const [bulletins, setBulletins] = useState<BulletinParent[]>([]);

  useEffect(() => {
    getParentBulletins().then(setBulletins);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Bulletins scolaires</h1>

      {bulletins.length === 0 ? (
        <p className="italic text-gray-500">
          Aucun bulletin publié.
        </p>
      ) : (
        <table className="w-full bg-white shadow rounded">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2">Élève</th>
              <th className="p-2">Classe</th>
              <th className="p-2">Trimestre</th>
              <th className="p-2">Moyenne</th>
              <th className="p-2">Rang</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>

          <tbody>
            {bulletins.map((b) => (
              <Fragment key={b.id}>
                {/* Ligne principale du bulletin */}
                <tr className="border-b">
                  <td className="p-2">{b.eleve_nom}</td>
                  <td className="p-2">{b.classe}</td>
                  <td className="p-2">{b.trimestre}</td>
                  <td className="p-2 text-center">
                    {b.moyenne_sur_10}
                  </td>
                  <td className="p-2 text-center">
                    {b.rang}e
                  </td>
                  <td className="p-2 text-center">
                    <button
                      className="text-blue-600 underline"
                      onClick={async () => {
                        const blob = await downloadBulletinPdf(b.id);
                        const url = URL.createObjectURL(blob);
                        window.open(url);
                      }}
                    >
                      Télécharger PDF
                    </button>
                  </td>
                </tr>

                {/* Ligne des notes */}
                {b.notes.length > 0 && (
                  <tr className="bg-gray-50">
                    <td colSpan={6} className="p-3">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left">
                              Matière / Composante
                            </th>
                            <th className="text-center">
                              Note
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {b.notes.map((n, idx) => (
                            <tr key={idx}>
                              <td>{n.libelle}</td>
                              <td className="text-center font-semibold">
                                {n.valeur}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                )}
              </Fragment>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
