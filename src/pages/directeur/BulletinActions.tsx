import {
  validerDirecteur,
  publierBulletin,
  telechargerPdf,
} from "../../api/directeur";
import type { Bulletin } from "../../api/directeur";

interface Props {
  bulletin: Bulletin;
  onUpdated: () => void;
}

export default function BulletinActions({ bulletin, onUpdated }: Props) {
  return (
    <div
      onClick={(e) => e.stopPropagation()} // 🔒 blindage supplémentaire
      className="flex gap-2 justify-center"
    >
      {bulletin.statut === "VALIDE_ENSEIGNANT" && (
        <button
          type="button"
          onClick={async (e) => {
            e.preventDefault();
            e.stopPropagation();
            await validerDirecteur(bulletin.id);
            onUpdated();
          }}
          className="text-sm px-3 py-1 border rounded hover:bg-gray-100"
        >
          Valider
        </button>
      )}

      {bulletin.statut === "VALIDE_DIRECTEUR" && (
        <button
          type="button"
          onClick={async (e) => {
            e.preventDefault();
            e.stopPropagation();
            await publierBulletin(bulletin.id);
            onUpdated();
          }}
          className="text-sm px-3 py-1 border rounded hover:bg-gray-100"
        >
          Publier
        </button>
      )}

      {bulletin.statut === "PUBLIE" && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            telechargerPdf(bulletin.id);
          }}
          className="text-sm px-3 py-1 border rounded hover:bg-gray-100"
        >
          Bulletin
        </button>
      )}
    </div>
  );
}

