// src/features/saas/tenants/TenantActions.tsx

import {
  activateTenant,
  deactivateTenant,
} from "../../../services/tenant.api";
import type { Tenant } from "../../../api/tenants";

interface Props {
  tenant: Tenant;
  onEdit: (tenant: Tenant) => void;
  onUpdated: () => void;
}

export default function TenantActions({
  tenant,
  onEdit,
  onUpdated,
}: Props) {
  const toggleStatus = async () => {
    if (tenant.is_active) {
      await deactivateTenant(tenant.id);
    } else {
      await activateTenant(tenant.id);
    }
    onUpdated();
  };

  return (
    <div className="flex gap-2">
      <button
        className="px-2 py-1 text-sm border rounded"
        onClick={() => onEdit(tenant)}
      >
        Modifier
      </button>

      <button
        className={`px-2 py-1 text-sm rounded text-white ${
          tenant.is_active ? "bg-red-600" : "bg-green-600"
        }`}
        onClick={toggleStatus}
      >
        {tenant.is_active ? "Désactiver" : "Activer"}
      </button>
    </div>
  );
}
