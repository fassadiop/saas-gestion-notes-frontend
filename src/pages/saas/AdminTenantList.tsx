// src/pages/saas/AdminTenantList.tsx

import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import {
  getAdminTenants,
  type AdminTenant,
} from "../../services/adminTenant.api";
import AdminTenantActions from "../../features/saas/adminTenants/AdminTenantActions";
import AdminTenantEditModal from "../../features/saas/adminTenants/AdminTenantEditModal";
import AdminTenantCreateModal from "../../features/saas/adminTenants/AdminTenantCreateModal";

export default function AdminTenantList() {
  const [admins, setAdmins] = useState<AdminTenant[]>([]);
  const [editingAdmin, setEditingAdmin] =
    useState<AdminTenant | null>(null);
  const [openCreate, setOpenCreate] = useState(false);

  const loadAdmins = () => {
    getAdminTenants().then(setAdmins);
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const columns = [
    {
      header: "Nom",
      accessor: (row: AdminTenant) => row.username,
    },
    {
      header: "Email",
      accessor: (row: AdminTenant) => row.email,
    },
    {
      header: "Établissement",
      accessor: (row: AdminTenant) => row.tenant_nom,
    },
    {
      header: "Statut",
      accessor: (row: AdminTenant) =>
        row.actif ? "Actif" : "Inactif",
    },
    {
      header: "Actions",
      accessor: (row: AdminTenant) => (
        <AdminTenantActions
          admin={row}
          onEdit={setEditingAdmin}
          onUpdated={loadAdmins}
        />
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">
          Administrateurs des établissements
        </h1>

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setOpenCreate(true)}
        >
          + Ajouter
        </button>
      </div>

      {/* TABLE */}
      <DataTable<AdminTenant> columns={columns} data={admins} />

      {/* MODALS */}
      {openCreate && (
        <AdminTenantCreateModal
          onClose={() => setOpenCreate(false)}
          onCreated={loadAdmins}
        />
      )}

      {editingAdmin && (
        <AdminTenantEditModal
          admin={editingAdmin}
          onClose={() => setEditingAdmin(null)}
          onSaved={loadAdmins}
        />
      )}
    </div>
  );
}
