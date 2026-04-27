// src/features/saas/academies/AcademieActions.tsx

import { deleteAcademie, updateAcademie } from "../../../api/academies";
import type { Academie } from "../../../api/academies";

export default function AcademieActions({
  academie,
  onEdit,
  onUpdated,
}: {
  academie: Academie;
  onEdit: (a: Academie) => void;
  onUpdated: () => void;
}) {
  const handleDelete = async () => {
    if (!confirm("Supprimer cette académie ?")) return;

    await deleteAcademie(academie.id);
    onUpdated();
  };

  const handleToggle = async () => {
    await updateAcademie(academie.id, {
      actif: !academie.actif,
    });
    onUpdated();
  };

  return (
    <div className="flex gap-2 justify-center">

      <button
        onClick={() => onEdit(academie)}
        className="text-blue-600 hover:underline text-sm"
      >
        Modifier
      </button>

      <button
        onClick={handleToggle}
        className="text-yellow-600 hover:underline text-sm"
      >
        {academie.actif ? "Désactiver" : "Activer"}
      </button>

      <button
        onClick={handleDelete}
        className="text-red-600 hover:underline text-sm"
      >
        Supprimer
      </button>

    </div>
  );
}