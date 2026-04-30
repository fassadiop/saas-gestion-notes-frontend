import { useEffect, useState } from "react";
import { getDashboardEnseignant } from "../../api/enseignant";
import { classeColumns } from "./columns";
import { DataTable } from "../../components/ui/DataTable";

export default function EnseignantDashboard() {
  const [classes, setClasses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardEnseignant()
      .then((res) => setClasses((res as any).classes))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Espace Enseignant</h1>

      {loading ? (
        <p>Chargement…</p>
      ) : (
        <DataTable
          columns={classeColumns}
          data={classes}
          searchKey="nom"
        />
      )}
    </div>
  );
}
