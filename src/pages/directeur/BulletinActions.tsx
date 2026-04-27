import {
  publierBulletin,
  telechargerPdf,
} from "../../api/directeur";
import type { Bulletin } from "../../api/directeur";

interface Props {
  bulletin: Bulletin;
  onUpdated: () => void;
  onValiderDirecteur: (bulletin: Bulletin) => void;
}

export default function BulletinActions({ 
  bulletin, 
  onUpdated, 
  onValiderDirecteur 
}: Props) {
  return (
    <div
      onClick={(e) => e.stopPropagation()} // 🔒 blindage supplémentaire
      className="flex gap-2 justify-center"
    >
      {bulletin.statut === "VALIDE_ENSEIGNANT" && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onValiderDirecteur(bulletin);
          }}
          className="text-sm bg-blue-400 px-3 py-1 border rounded hover:bg-gray-100"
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
          className="text-sm bg-green-500 px-3 py-1 border rounded hover:bg-green-100"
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

