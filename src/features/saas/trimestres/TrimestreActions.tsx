// src/features/saas/trimestres/TrimestreActions.tsx

import { activerTrimestre, cloturerTrimestre, deleteTrimestre } from "../../../api/trimestre";

export default function TrimestreActions({
  trimestre,
  onEdit,
  onUpdated,
}: any) {
  return (
    <div className="flex gap-2">

      <button onClick={() => onEdit(trimestre)}>
        ✏️
      </button>

      {!trimestre.actif && !trimestre.cloture && (
        <button
          onClick={async () => {
            await activerTrimestre(trimestre.id);
            onUpdated();
          }}
        >
          Activer
        </button>
      )}

      {!trimestre.cloture && (
        <button
          onClick={async () => {
            if (!confirm("Clôturer ce trimestre ?")) return;
            await cloturerTrimestre(trimestre.id);
            onUpdated();
          }}
        >
          Clôturer
        </button>
      )}

      <button
        onClick={async () => {
          if (!confirm("Supprimer ?")) return;
          await deleteTrimestre(trimestre.id);
          onUpdated();
        }}
      >
        🗑️
      </button>

    </div>
  );
}