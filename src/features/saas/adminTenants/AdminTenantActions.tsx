import {
  activateAdminTenant,
  deactivateAdminTenant,
  type AdminTenant,
} from "../../../services/adminTenant.api";

interface Props {
  admin: AdminTenant;
  onEdit: (admin: AdminTenant) => void;
  onUpdated: () => void;
}

export default function AdminTenantActions({
  admin,
  onEdit,
  onUpdated,
}: Props) {
  const toggleStatus = async () => {
    if (admin.actif) {
      await deactivateAdminTenant(admin.id);
    } else {
      await activateAdminTenant(admin.id);
    }
    onUpdated();
  };

  return (
    <div className="flex gap-2">
      <button
        className="px-2 py-1 text-sm border rounded"
        onClick={() => onEdit(admin)}
      >
        Modifier
      </button>

      <button
        className={`px-2 py-1 text-sm rounded text-white ${
          admin.actif ? "bg-red-600" : "bg-green-600"
        }`}
        onClick={toggleStatus}
      >
        {admin.actif ? "Désactiver" : "Activer"}
      </button>
    </div>
  );
}
