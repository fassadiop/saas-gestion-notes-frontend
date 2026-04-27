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
import api from "../../api/axios";

export default function AdminTenantList() {
  const [admins, setAdmins] = useState<AdminTenant[]>([]);
  const [editingAdmin, setEditingAdmin] =
    useState<AdminTenant | null>(null);
  const [openCreate, setOpenCreate] = useState(false);

 const loadAdmins = async () => {
    const res = await api.get("/admin-tenants/");
    console.log("🔥 RESPONSE =", res.data);

    if (Array.isArray(res.data)) {
      setAdmins(res.data);
    } else {
      setAdmins(res.data.results || []);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const columns = [
  { header: "Nom utilisateur", accessorKey: "username" },
  { header: "Email", accessorKey: "email" },
  { header: "Établissement", accessorKey: "tenant_nom" },

  {
    header: "Statut",
    cell: ({ row }: any) =>
      row.original.is_active ? "Actif" : "Inactif",
  },

  {
    header: "Actions",
    cell: ({ row }: any) => (
      <AdminTenantActions
        admin={row.original}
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
      <DataTable
        data={Array.isArray(admins) ? admins : []}
        columns={columns}
      />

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
