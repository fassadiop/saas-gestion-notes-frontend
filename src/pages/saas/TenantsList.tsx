// src/pages/saas/TenantsList.tsx

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTenants } from "../../services/tenant.api";
import type { Tenant } from "../../api/tenants";
import { DataTable } from "../../components/ui/DataTable";
import TenantActions from "../../features/saas/tenants/TenantActions";
import TenantEditModal from "../../features/saas/tenants/TenantEditModal";

export default function TenantsList() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);

  const loadTenants = () => {
    getTenants().then(setTenants);
  };

  useEffect(() => {
    loadTenants();
  }, []);

  const columns = [
    {
      header: "Nom",
      accessor: (row: Tenant) => row.nom,
    },
    {
      header: "Code",
      accessor: (row: Tenant) => row.code,
    },
    {
      header: "Localisation",
      accessor: (row: Tenant) => row.localisation ?? "-",
    },
    {
      header: "Statut",
      accessor: (row: Tenant) => (row.is_active ? "Actif" : "Inactif"),
    },
    {
      header: "Créé le",
      accessor: (row: Tenant) =>
        new Date(row.date_creation).toLocaleDateString(),
    },
    {
      header: "Actions",
      accessor: (row: Tenant) => (
        <TenantActions
          tenant={row}
          onEdit={setEditingTenant}
          onUpdated={loadTenants}
        />
      ),
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Établissements</h1>
        <Link
          to="/saas/tenants/create"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Nouvel établissement
        </Link>
      </div>

      <DataTable<Tenant> columns={columns} data={tenants} />

      {editingTenant && (
        <TenantEditModal
          tenant={editingTenant}
          onClose={() => setEditingTenant(null)}
          onSaved={loadTenants}
        />
      )}
    </div>
  );
}
