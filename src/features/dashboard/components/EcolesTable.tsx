import { useMemo, useState } from "react";
import type { EcolePerformance } from "../types/dashboard.types";

const ITEMS_PER_PAGE = 5;

const EcolesTable = ({ data }: { data: EcolePerformance[] }) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // 🔎 Filtrage
  const filtered = useMemo(() => {
    return data.filter((e) =>
      e.tenant__nom.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  // 📊 Tri
  const sorted = useMemo(() => {
    return [...filtered].sort(
      (a, b) => (b.moyenne || 0) - (a.moyenne || 0)
    );
  }, [filtered]);

  // 📄 Pagination
  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);

  const paginated = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return sorted.slice(start, start + ITEMS_PER_PAGE);
  }, [sorted, page]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow space-y-4">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">🏫 Performance des écoles</h3>

        <input
          type="text"
          placeholder="Rechercher une école..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="border px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">

          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-3 py-2">#</th>
              <th className="text-left px-3 py-2">École</th>
              <th className="text-center px-3 py-2">Élèves</th>
              <th className="text-center px-3 py-2">Moyenne</th>
              <th className="text-center px-3 py-2">Réussite</th>
              <th className="text-center px-3 py-2">Publication</th>
            </tr>
          </thead>

          <tbody>
            {paginated.map((e, index) => {
              const rank = (page - 1) * ITEMS_PER_PAGE + index + 1;

              return (
                <tr
                  key={e.tenant__id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  {/* RANK */}
                  <td className="px-3 py-2 font-bold text-gray-500">
                    {rank}
                  </td>

                  {/* ECOLE */}
                  <td className="px-3 py-2 font-medium">
                    {e.tenant__nom}
                  </td>

                  {/* EFFECTIF */}
                  <td className="px-3 py-2 text-center">
                    {e.nb_eleves}
                  </td>

                  {/* MOYENNE */}
                  <td className="px-3 py-2 text-center font-semibold">
                    <span
                      className={`px-2 py-1 rounded ${
                        (e.moyenne || 0) >= 7
                          ? "bg-green-100 text-green-700"
                          : (e.moyenne || 0) >= 5
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {e.moyenne?.toFixed(2) || "0.00"}
                    </span>
                  </td>

                  {/* REUSSITE */}
                  <td className="px-3 py-2 text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        e.taux_reussite >= 70
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {e.taux_reussite?.toFixed(1) || 0}%
                    </span>
                  </td>

                  {/* PUBLICATION */}
                  <td className="px-3 py-2 text-center">
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        e.taux_publication >= 80
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {e.taux_publication?.toFixed(1) || 0}%
                    </span>
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between items-center text-sm">

        <span className="text-gray-500">
          Page {page} / {totalPages || 1}
        </span>

        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            className="px-3 py-1 border rounded disabled:opacity-50"
            disabled={page === 1}
          >
            Précédent
          </button>

          <button
            onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
            className="px-3 py-1 border rounded disabled:opacity-50"
            disabled={page === totalPages}
          >
            Suivant
          </button>
        </div>

      </div>
    </div>
  );
};

export default EcolesTable;