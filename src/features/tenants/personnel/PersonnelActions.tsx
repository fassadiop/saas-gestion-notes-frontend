// src/features/tenant/personnel/PersonnelActions.tsx

import {
  activatePersonnel,
  deactivatePersonnel,
} from "../../../services/personnel.api";
import type { Personnel } from "../../../services/personnel.api";

interface Props {
  personnel: Personnel;
  onEdit: (p: Personnel) => void;
  onUpdated: () => void;
}

export default function PersonnelActions({
  personnel,
  onEdit,
  onUpdated,
}: Props) {
  const toggleStatus = async () => {
    if (personnel.is_active) {
      await deactivatePersonnel(personnel.id);
    } else {
      await activatePersonnel(personnel.id);
    }
    onUpdated();
  };

  return (
    <div className="flex gap-2">
      <button
        className="px-2 py-1 text-sm border rounded"
        onClick={() => onEdit(personnel)}
      >
        Modifier
      </button>

      <button
        className={`px-2 py-1 text-sm rounded text-white ${
          personnel.is_active
            ? "bg-red-600"
            : "bg-green-600"
        }`}
        onClick={toggleStatus}
      >
        {personnel.is_active ? "Désactiver" : "Activer"}
      </button>
    </div>
  );
}
