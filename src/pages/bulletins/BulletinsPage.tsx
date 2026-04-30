import { useEffect, useState } from "react";
import { getBulletins } from "../../api/directeur";
import { DataTable } from "../../components/ui/DataTable";
import BulletinActions from "../directeur/BulletinActions";
import type { Bulletin } from "../../api/directeur";

export default function BulletinsPage() {
  const [bulletins, setBulletins] = useState<Bulletin[]>([]);
  const [loading, setLoading] = useState(true);

  const reloadBulletins = () => {
    setLoading(true);
    getBulletins()
      .then((res) => setBulletins(res.results))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reloadBulletins();
  }, []);

  const handleValiderDirecteur = async (bulletin: Bulletin) => {
    // 👉 à adapter selon ton API
    console.log("Valider directeur", bulletin);

    // exemple typique :
    // await validerBulletinDirecteur(bulletin.id);

    reloadBulletins();
  };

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
          onValiderDirecteur={handleValiderDirecteur}
        />
      ),
    },
  ];

  if (loading) {
    return <p>Chargement…</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Bulletins trimestriels
        </h1>
        <p className="text-sm text-gray-500">
          Validation, publication et export PDF
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border">
        <DataTable columns={columns} data={bulletins} />
      </div>
    </div>
  );
}
