import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import { Modal } from "../../components/ui/Modal";
import { getAdminTenants } from "../../api/adminTenants";
import { getTenants } from "../../api/tenants";
import AdminTenantForm from "./AdminTenantForm";
import type { AdminTenant } from "../../api/adminTenants";
import type { Tenant } from "../../api/tenants";

export default function AdminTenantsPage() {
  const [rows, setRows] = useState<AdminTenant[]>([]);
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    const [admins, tenantsRes] = await Promise.all([
      getAdminTenants(),
      getTenants(),
    ]);
    setRows(admins);
    setTenants(tenantsRes);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Administrateurs d’établissement</h1>
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Ajouter
        </button>
      </div>

      <DataTable
        loading={loading}
        data={rows}
        columns={[
          { header: "Username", accessorKey: "username" },
          { header: "Email", accessorKey: "email" },
          {
            header: "Établissement",
            cell: ({ row }) => {
              const r = row.original;

              return (
                tenants.find((t) => t.id === r.tenant)?.nom || "-"
              );
            },
          },
        ]}
      />

      <Modal
        open={open}
        title="Ajouter un administrateur d’établissement"
        onClose={() => setOpen(false)}
      >
        <AdminTenantForm
          tenants={tenants}
          onSuccess={() => {
            setOpen(false);
            load();
          }}
        />
      </Modal>
    </div>
  );
}
