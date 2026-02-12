import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import {
  getPersonnel,
  type Personnel,
} from "../../services/personnel.api";
import PersonnelActions from "./personnel/PersonnelActions";
import PersonnelCreateModal from "../../features/tenants/personnel/PersonnelCreateModal";

export default function PersonnelPage() {
  const [items, setItems] = useState<Personnel[]>([]);
  const [openCreate, setOpenCreate] = useState(false);
  const load = () => {
    getPersonnel().then(setItems);
  };

  useEffect(() => {
    load();
  }, []);

  const columns = [
    {
      header: "Nom d’utilisateur",
      accessor: (row: Personnel) => row.username,
    },
    {
      header: "Email",
      accessor: (row: Personnel) => row.email,
    },
    {
      header: "Rôle",
      accessor: (row: Personnel) => row.role,
    },
    {
      header: "Statut",
      accessor: (row: Personnel) =>
        row.is_active ? "Actif" : "Inactif",
    },
    {
      header: "Actions",
      accessor: (row: Personnel) => (
        <PersonnelActions
          user={row}
          onUpdated={load}
        />
      ),
    },
  ];

  return (
    
    <div className="space-y-4">
      <h1 className="text-xl font-bold">
        Personnel de l’établissement
      </h1>

      <DataTable<Personnel> columns={columns} data={items} />
        
        <div className="flex justify-between items-center">
            <h1 className="text-xl font-bold">
                Personnel de l’établissement
            </h1>

            <button
                className="bg-blue-600 text-white px-4 py-2 rounded"
                onClick={() => setOpenCreate(true)}
            >
                + Ajouter
            </button>
        </div>
        {openCreate && (
            <PersonnelCreateModal
                onClose={() => setOpenCreate(false)}
                onCreated={load}
            />
        )}
    </div>
  );
}
