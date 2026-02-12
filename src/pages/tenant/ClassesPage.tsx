import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import {
  getClasses,
  type Classe,
} from "../../services/classes.api";
import ClasseActions from "./classes/ClasseActions";
import ClasseCreateModal from "../../features/tenants/classes/ClasseCreateModal";

export default function ClassesPage() {
  const [items, setItems] = useState<Classe[]>([]);
  const [openCreate, setOpenCreate] = useState(false);

  const load = () => getClasses().then(setItems);

  useEffect(() => {
    load();
  }, []);

  const columns = [
    { header: "Classe", accessor: (r: Classe) => r.nom },
    { header: "Niveau", accessor: (r: Classe) => r.niveau },
    {
      header: "Année",
      accessor: (r: Classe) => r.annee_libelle,
    },
    {
      header: "Statut",
      accessor: (r: Classe) => (r.actif ? "Active" : "Inactive"),
    },
    {
      header: "Actions",
      accessor: (r: Classe) => (
        <ClasseActions classe={r} onUpdated={load} />
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Classes</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setOpenCreate(true)}
        >
          + Ajouter
        </button>
      </div>

      <DataTable<Classe> columns={columns} data={items} />

      {openCreate && (
        <ClasseCreateModal
          onClose={() => setOpenCreate(false)}
          onCreated={load}
        />
      )}
    </div>
  );
}
