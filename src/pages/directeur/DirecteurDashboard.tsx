import { useEffect, useState } from "react";
import { getBulletins } from "../../api/directeur";
import { DataTable } from "../../components/ui/DataTable";
import BulletinActions from "./BulletinActions";
import type { Bulletin } from "../../api/directeur";

export default function DirecteurDashboard() {
  const [bulletins, setBulletins] = useState<Bulletin[]>([]);
  const [loading, setLoading] = useState(true);

  const reloadBulletins = () => {
    setLoading(true);
    getBulletins()
      .then(setBulletins)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reloadBulletins();
  }, []);

  const columns = [
    {
      header: "Élève",
      accessorKey: "eleve",
    },
    {
      header: "Trimestre",
      accessorKey: "trimestre",
      cell: ({ row }: any) => `T${row.original.trimestre}`,
    },
    {
      header: "Moyenne /10",
      accessorKey: "moyenne_sur_10",
    },
    {
      header: "Rang",
      accessorKey: "rang",
    },
    {
      header: "Statut",
      accessorKey: "statut",
    },
    {
      header: "Actions",
      cell: ({ row }: any) => (
        <BulletinActions
          bulletin={row.original}
          onUpdated={reloadBulletins}
        />
      ),
    },
  ];

  if (loading) {
    return <p>Chargement…</p>;
  }

  return (
    <div className="space-y-6">
      {/* TITRE */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Bulletins trimestriels
        </h1>
        <p className="text-sm text-gray-500">
          Validation, publication et export PDF
        </p>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-lg shadow-sm border">
        <DataTable columns={columns} data={bulletins} />
      </div>
    </div>
  );
}
