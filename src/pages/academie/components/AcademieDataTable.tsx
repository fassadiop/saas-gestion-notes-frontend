import { useState, useMemo } from "react";

const PAGE_SIZE = 10;

const Badge = ({ value }: any) => {
  let color = "bg-gray-200";

  if (value >= 70) color = "bg-green-500 text-white";
  else if (value >= 50) color = "bg-yellow-400";
  else color = "bg-red-500 text-white";

  return (
    <span className={`px-2 py-1 rounded text-xs ${color}`}>
      {value?.toFixed(1)}%
    </span>
  );
};

const AcademieDataTable = ({ data }: any) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState("academie_nom");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // 🔥 FILTER + SORT (optimisé)
  const processedData = useMemo(() => {
    let result = [...(data || [])];

    // 🔍 FILTER
    result = result.filter((a: any) =>
      (a.academie_nom || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    );

    // 🔽 SORT
    result.sort((a: any, b: any) => {
      const valA = a[sortKey] ?? 0;
      const valB = b[sortKey] ?? 0;

      if (typeof valA === "string") {
        return sortOrder === "asc"
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      }

      return sortOrder === "asc"
        ? valA - valB
        : valB - valA;
    });

    return result;
  }, [data, search, sortKey, sortOrder]);

  // 📄 PAGINATION
  const totalPages = Math.ceil(processedData.length / PAGE_SIZE);

  const paginatedData = processedData.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  // 🔥 TRI CLICK
  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow space-y-4">

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Rechercher une académie..."
        className="border p-2 rounded w-full"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* TABLE */}
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left cursor-pointer" onClick={() => handleSort("academie_nom")}>
              Académie
            </th>
            <th onClick={() => handleSort("nb_eleves")} className="cursor-pointer">Élèves</th>
            <th onClick={() => handleSort("moyenne")} className="cursor-pointer">Moyenne</th>
            <th onClick={() => handleSort("taux_reussite")} className="cursor-pointer">Réussite</th>
            <th onClick={() => handleSort("taux_publication")} className="cursor-pointer">Publication</th>
          </tr>
        </thead>

        <tbody>
          {paginatedData.map((a: any) => (
            <tr key={a.academie_id} className="border-t hover:bg-gray-50">
              <td>{a.academie_nom}</td>
              <td className="text-center">{a.nb_eleves}</td>
              <td className="text-center">{a.moyenne?.toFixed(2)}</td>
              <td className="text-center">
                <Badge value={a.taux_reussite} />
              </td>
              <td className="text-center">
                <Badge value={a.taux_publication} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 📄 PAGINATION */}
      <div className="flex justify-between items-center text-sm">

        <div>
          Page {page} / {totalPages || 1}
        </div>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Précédent
          </button>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Suivant
          </button>
        </div>

      </div>

    </div>
  );
};

export default AcademieDataTable;