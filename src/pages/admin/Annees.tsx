import { useEffect, useState } from "react";
import { getAnnees, createAnnee, setActiveAnnee, setInactiveAnnee } from "../../api/annees";
import type { AnneeScolaire } from "../../api/annees";

const REGEX_LIBELLE = /^\d{4}-\d{4}$/;

export default function AnneesPage() {
  const [annees, setAnnees] = useState<AnneeScolaire[]>([]);
  const [form, setForm] = useState({
    libelle: "",
    date_debut: "",
    date_fin: "",
    actif: false,
  });
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setAnnees(await getAnnees());
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!REGEX_LIBELLE.test(form.libelle)) {
      setError("Format invalide. Utilisez YYYY-YYYY (ex: 2025-2026).");
      return;
    }

    await createAnnee(form);
    setForm({ libelle: "", date_debut: "", date_fin: "", actif: false });
    refresh();
  };

  const activer = async (id: number) => {
    await setActiveAnnee(id);
    refresh();
  };
  const desactiver = async (id: number) => {
    await setInactiveAnnee(id);
    refresh();
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Années scolaires</h1>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded mb-6">
        {error && <p className="text-red-600 mb-2">{error}</p>}

        <div className="grid grid-cols-4 gap-4">
          <input
            className="border p-2 rounded"
            placeholder="Libellé (YYYY-YYYY)"
            value={form.libelle}
            onChange={(e) =>
              setForm({ ...form, libelle: e.target.value })
            }
          />
          <input
            type="date"
            className="border p-2 rounded"
            value={form.date_debut}
            onChange={(e) =>
              setForm({ ...form, date_debut: e.target.value })
            }
          />
          <input
            type="date"
            className="border p-2 rounded"
            value={form.date_fin}
            onChange={(e) =>
              setForm({ ...form, date_fin: e.target.value })
            }
          />
          <button className="bg-blue-600 text-white rounded px-4">
            Ajouter
          </button>
        </div>
      </form>

      {/* Liste */}
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 text-left">Libellé</th>
            <th className="p-2">Début</th>
            <th className="p-2">Fin</th>
            <th className="p-2">Statut</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {annees.map((a) => (
            <tr key={a.id} className="border-t">
              <td className="p-2">{a.libelle}</td>
              <td className="p-2 text-center">{a.date_debut}</td>
              <td className="p-2 text-center">{a.date_fin}</td>
              <td className="p-2 text-center">
                {a.actif ? (
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm">
                    Active
                  </span>
                ) : (
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">
                    Inactive
                  </span>
                )}
              </td>
              <td className="p-2 text-center">
                {a.actif ? (
                  <button
                    onClick={() => desactiver(a.id)}
                    className="text-red-600 hover:underline"
                  >
                    Désactiver
                  </button>
                ) : (
                  <button
                    onClick={() => activer(a.id)}
                    className="text-blue-600 hover:underline"
                  >
                    Activer
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
