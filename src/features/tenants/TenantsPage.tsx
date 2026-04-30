import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import { Modal } from "../../components/ui/Modal";
import {
  getTenants,
  toggleTenant,
} from "../../api/tenants";
import TenantForm from "./TenantForm";
import type { Tenant } from "../../api/tenants";

export default function TenantsPage() {
  const [tenants, setTenants] = useState<Tenant[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Tenant | null>(null);

  const load = async () => {
    setLoading(true);
    const res = await getTenants();
    setTenants(res);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Établissements</h1>
        <button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          + Ajouter
        </button>
      </div>

      <DataTable
        loading={loading}
        data={tenants}
        columns={[
          { header: "Nom", accessorKey: "nom"},
          { header: "Code", accessorKey: "code" },
          {
            header: "Statut",
            accessorKey: "actif",
            cell: ({ row }) =>
              row.original.actif ? (
                <span className="text-emerald-600">Actif</span>
              ) : (
                <span className="text-red-600">Inactif</span>
              ),
          },
          {
            header: "Actions",
            cell: ({ row }) => {
              const t = row.original;

              return (
                <div className="flex gap-3">
                  <button
                    className="text-blue-600 text-sm"
                    onClick={() => {
                      setEditing(t);
                      setOpen(true);
                    }}
                  >
                    Modifier
                  </button>

                  <button
                    className="text-sm text-slate-600"
                    onClick={async () => {
                      await toggleTenant(t);
                      load();
                    }}
                  >
                    {t.actif ? "Désactiver" : "Activer"}
                  </button>
                </div>
              );
            },
          },
        ]}
      />

      <Modal
        open={open}
        title={editing ? "Modifier l’établissement" : "Nouvel établissement"}
        onClose={() => setOpen(false)}
      >
        <TenantForm
          tenant={editing || undefined}
          onSuccess={() => {
            setOpen(false);
            load();
          }}
        />
      </Modal>
    </div>
  );
}
