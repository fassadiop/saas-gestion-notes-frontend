import { useEffect, useState } from "react";
import { DataTable } from "../../components/ui/DataTable";
import { useAuth } from "../../auth/AuthContext";
import {
  getBulletins,
  type Bulletin,
  validerEnseignant,
  validerDirecteur,
  exportBulletinPdf,
} from "../../services/bulletins.api";


export default function BulletinsListPage() {
  const [items, setItems] = useState<Bulletin[]>([]);
  const { user } = useAuth();

  const load = () => getBulletins().then(setItems);

  useEffect(() => {
    load();
  }, []);

  const columns = [
    { header: "Élève", accessor: (b: Bulletin) => b.eleve_nom },
    { header: "Trimestre", accessor: (b: Bulletin) => b.trimestre_label },
    { header: "Moyenne /10", accessor: (b: Bulletin) => b.moyenne_sur_10 },
    { header: "Rang", accessor: (b: Bulletin) => b.rang },
    { header: "Statut", accessor: (b: Bulletin) => b.statut },
    {
      header: "Actions",
      accessor: (b: Bulletin) => (
        <div className="flex gap-2">
          {user?.role === "ENSEIGNANT" &&
            b.statut === "BROUILLON" && (
              <button
                className="btn-primary"
                onClick={() =>
                  validerEnseignant(b.id).then(load)
                }
              >
                Valider
              </button>
            )}

          {user?.role === "DIRECTEUR" &&
            b.statut === "VALIDE_ENSEIGNANT" && (
              <button
                className="btn-success"
                onClick={() =>
                  validerDirecteur(b.id).then(load)
                }
              >
                Publier
              </button>
            )}

          {b.statut === "PUBLIE" && (
            <button
              className="btn-secondary"
              onClick={() => exportBulletinPdf(b.id)}
            >
              PDF
            </button>
          )}
        </div>
      ),
    },
  ];

  return <DataTable columns={columns} data={items} />;
}
