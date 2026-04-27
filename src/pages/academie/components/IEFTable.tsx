import { useState } from "react";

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

const IEFDataTable = ({ data }: any) => {
  const [search, setSearch] = useState("");

  // 🔥 FILTRE
  const filtered = data.filter((i: any) =>
    i.tenant__inspection__nom
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="bg-white p-4 rounded-xl shadow space-y-4">

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Rechercher une IEF..."
        className="border p-2 rounded w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-2 text-left">IEF</th>
            <th className="p-2">Élèves</th>
            <th className="p-2">Moyenne</th>
            <th className="p-2">Réussite</th>
            <th className="p-2">Publication</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((i: any) => (
            <tr key={i.tenant__inspection__id} className="border-t hover:bg-gray-50">
              <td className="p-2">{i.tenant__inspection__nom}</td>
              <td className="p-2 text-center">{i.nb_eleves}</td>
              <td className="p-2 text-center">{i.moyenne?.toFixed(2)}</td>
              <td className="p-2 text-center">
                <Badge value={i.taux_reussite} />
              </td>
              <td className="p-2 text-center">
                <Badge value={i.taux_publication} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* EMPTY STATE */}
      {filtered.length === 0 && (
        <div className="text-center text-gray-400 text-sm">
          Aucun résultat
        </div>
      )}
    </div>
  );
};

export default IEFDataTable;