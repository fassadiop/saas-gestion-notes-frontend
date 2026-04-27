// src/features/inscription/pages/InscriptionListPage.tsx

import { useEffect, useState } from "react";
import { getInscriptions } from "../../../api/inscriptionService";
import { DataTable } from "../../../components/ui/DataTable";
import { useNavigate } from "react-router-dom";

export default function InscriptionListPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
    total: 0,
  });
  const [params, setParams] = useState({
    page: 1,
    search: "",
    classe: "",
    annee: "",
    actif: "",
  });

  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);

    const res = await getInscriptions({
        ...params,
        page: pagination.page,
    });

    setData(res.data.results);
    setPagination((prev) => ({
        ...prev,
        total: res.data.count,
    }));

    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [params]);

  // 🔥 handlers
  const handleSearch = (e: any) => {
    setParams({ ...params, search: e.target.value, page: 1 });
  };

  const handleFilter = (key: string, value: any) => {
    setParams({ ...params, [key]: value, page: 1 });
  };

  const columns = [
    { header: "Nom", accessorKey: "eleve_nom" },
    { header: "Prénom", accessorKey: "eleve_prenom" },
    { header: "Classe", accessorKey: "classe_nom" },
    { header: "Année", accessorKey: "annee" },
    {
      header: "Statut",
      cell: ({ row }: any) => (
        <span
          className={
            row.original.actif
              ? "text-green-600 font-semibold"
              : "text-red-500"
          }
        >
          {row.original.actif ? "Actif" : "Inactif"}
        </span>
      ),
    },
    { header: "Date", accessorKey: "date_inscription" },

    {
      header: "Actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <button
            className="text-blue-600"
            onClick={() =>
              navigate(`/directeur/inscriptions/${row.original.id}`)
            }
          >
            Voir
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="flex justify-between">
        <h1 className="text-xl font-bold">Inscriptions</h1>

        <button
          className="btn-primary"
          onClick={() => navigate("/directeur/inscriptions/new")}
        >
          + Nouvelle inscription
        </button>
      </div>

      {/* 🔍 SEARCH */}
      <input
        placeholder="Rechercher élève..."
        className="input w-full"
        onChange={handleSearch}
      />

      {/* 🎯 FILTRES */}
      <div className="flex gap-2">
        <select
          className="input"
          onChange={(e) => handleFilter("actif", e.target.value)}
        >
          <option value="">Tous</option>
          <option value="true">Actif</option>
          <option value="false">Inactif</option>
        </select>

        {/* 🔜 brancher API classes */}
        <select
          className="input"
          onChange={(e) => handleFilter("classe", e.target.value)}
        >
          <option value="">Classe</option>
        </select>

        <select
          className="input"
          onChange={(e) => handleFilter("annee", e.target.value)}
        >
          <option value="">Année</option>
        </select>
      </div>

      {/* TABLE */}
      <DataTable
        columns={columns}
        data={data}
        loading={loading}
        page={pagination.page}
        pageSize={pagination.pageSize}
        total={pagination.total}
        onPageChange={(page) =>
            setPagination((prev) => ({ ...prev, page }))
        }
      />
    </div>
  );
}