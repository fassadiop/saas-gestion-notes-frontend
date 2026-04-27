// src/features/saas/inspections/InspectionActions.tsx

import { deleteInspection } from "../../../api/inspections";

export default function InspectionActions({
  inspection,
  onEdit,
  onUpdated,
}: any) {
  const handleDelete = async () => {
    if (!confirm("Supprimer cette inspection ?")) return;

    await deleteInspection(inspection.id);
    onUpdated();
  };

  return (
    <div className="flex gap-2">
      <button
        onClick={() => onEdit(inspection)}
        className="text-blue-600"
      >
        Modifier
      </button>

      <button
        onClick={handleDelete}
        className="text-red-600"
      >
        Supprimer
      </button>
    </div>
  );
}