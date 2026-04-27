// src/pages/directeur/DirecteurBulletins.tsx

import { useEffect, useState } from "react";
import { getBulletins, validerBulletins, publierBulletins } from "../../api/directeur";
import { DataTable } from "../../components/ui/DataTable";
import BulletinActions from "./BulletinActions";
import { Search } from "lucide-react";
import { validerBulletinsConseil } from "../../api/directeur";

export default function DirecteurBulletins() {
  const [showDecisionModal, setShowDecisionModal] = useState(false);
  const [decisionData, setDecisionData] = useState<any>(null);

  const [data, setData] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);

  const [search, setSearch] = useState("");
  const [ordering, setOrdering] = useState("-moyenne_sur_10");
  const [statut, setStatut] = useState("");

  const [selectedRows, setSelectedRows] = useState<any>({});
  const selectedIds = Object.keys(selectedRows).map(Number);

  const fetchData = () => {
    setLoading(true);

    getBulletins({
      page,
      page_size: pageSize,
      search,
      ordering,
      statut,
    })
      .then((res) => {
        console.log("API BULLETINS =>", res.results);
        setData(res.results);
        setTotal(res.count);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    const delay = setTimeout(fetchData, 300);
    return () => clearTimeout(delay);
  }, [page, search, ordering, statut]);

  useEffect(() => {
    setSelectedRows({});
  }, [page, search, statut]);

  const reload = () => fetchData();

  const columns = [
    {
      id: "select",
      header: ({ table }: any) => (
        <input
          type="checkbox"
          checked={table.getIsAllRowsSelected()}
          onChange={table.getToggleAllRowsSelectedHandler()}
        />
      ),
      cell: ({ row }: any) => (
        <input
          type="checkbox"
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
        />
      ),
    },
    {
      header: "Élève",
      cell: ({ row }: any) => {
        const e = row.original.eleve_detail;
        return (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
              {e?.nom?.[0]}
            </div>
            <div>
              <div className="font-semibold">
                {e?.nom} {e?.prenom}
              </div>
              <div className="text-xs text-gray-400">
                {e?.classe}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      header: "Trimestre",
      cell: ({ row }: any) => `T${row.original.trimestre_numero}`,
    },
    {
      header: "Moyenne",
      cell: ({ row }: any) => {
        const m = row.original.moyenne_sur_10;
        const color =
          m >= 8 ? "text-green-600" :
          m >= 5 ? "text-yellow-600" :
          "text-red-600";

        return (
          <span className={`font-bold ${color}`}>
            {m?.toFixed(2)}
          </span>
        );
      },
    },
    {
      header: "Rang",
      cell: ({ row }: any) => (
        <span className="bg-gray-100 px-2 py-1 rounded text-xs">
          #{row.original.rang}
        </span>
      ),
    },
    {
      header: "Statut",
      cell: ({ row }: any) => {
        const s = row.original.statut;
        const styles: any = {
          BROUILLON: "bg-gray-100 text-gray-600",
          VALIDE_ENSEIGNANT: "bg-blue-100 text-blue-700",
          VALIDE_DIRECTEUR: "bg-purple-100 text-purple-700",
          PUBLIE: "bg-green-100 text-green-700",
        };

        return (
          <span className={`px-2 py-1 rounded text-xs font-medium ${styles[s]}`}>
            {s.replace("_", " ")}
          </span>
        );
      },
    },
    {
      header: "Actions",
      cell: ({ row }: any) => (
        <BulletinActions
          bulletin={row.original}
          onUpdated={reload}
          onValiderDirecteur={(bulletin) => {
            if (bulletin.trimestre_numero === 3) {
              setDecisionData({
                ids: [bulletin.id],
                decision: "",
                mention: "",
                commentaire: ""
              });
              setShowDecisionModal(true);
            } else {
              validerBulletins([bulletin.id]).then(() => reload());
            }
          }}
        />
      ),
    },
  ];

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Gestion des bulletins
          </h1>
          <p className="text-sm text-gray-500">
            Validation et publication des résultats
          </p>
        </div>
      </div>

      {/* FILTRES */}
      <div className="flex gap-4 items-center bg-white p-4 rounded-xl shadow border">

        <div className="flex items-center border rounded px-3 py-2 w-80">
          <Search size={16} className="text-gray-400 mr-2" />
          <input
            placeholder="Rechercher un élève..."
            value={search}
            onChange={(e) => {
              setPage(1);
              setSearch(e.target.value);
            }}
            className="outline-none w-full"
          />
        </div>

        <select
          value={statut}
          onChange={(e) => {
            setPage(1);
            setStatut(e.target.value);
          }}
          className="border px-3 py-2 rounded"
        >
          <option value="">Tous les statuts</option>
          <option value="BROUILLON">Brouillon</option>
          <option value="VALIDE_ENSEIGNANT">Validé enseignant</option>
          <option value="VALIDE_DIRECTEUR">Validé directeur</option>
          <option value="PUBLIE">Publié</option>
        </select>

      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow border overflow-hidden">
        <DataTable
          columns={columns}
          data={data}
          total={total}
          page={page}
          onPageChange={setPage}
          rowSelection={selectedRows}
          onRowSelectionChange={setSelectedRows}
          onSortingChange={(sorting: any) => {
            const s = sorting?.[0];
            if (!s) return;
            setOrdering(s.desc ? `-${s.id}` : s.id);
          }}
        />
      </div>

      {/* ACTIONS MASSE */}
      {selectedIds.length > 0 && (
        <div className="sticky top-0 z-10 flex items-center justify-between bg-blue-50 border border-blue-200 p-3 rounded-xl shadow">

          <span className="text-sm text-blue-700 font-medium">
            {selectedIds.length} bulletin(s) sélectionné(s)
          </span>

          <div className="flex gap-2">

            <button
              onClick={async () => {
                if (!confirm("Valider les bulletins sélectionnés ?")) return;

                const selected = data.filter(b => selectedIds.includes(b.id));

                console.log("SELECTED IDS =>", selectedIds);

                console.log("SELECTED DATA =>", selected.map(b => ({
                  id: b.id,
                  trimestre: b.trimestre,
                  trimestre_numero: b.trimestre_numero
                })));

                const t3Ids = selected
                  .filter(b => b.trimestre_numero === 3)
                  .map(b => b.id);

                const otherIds = selected
                  .filter(b => b.trimestre_numero !== 3)
                  .map(b => b.id);

                // ❌ BLOQUER mélange
                if (t3Ids.length > 0 && otherIds.length > 0) {
                  alert("Impossible de valider des trimestres différents");
                  return;
                }

                // ✅ T3 → modal
                if (t3Ids.length > 0) {
                  setDecisionData({
                    ids: t3Ids,
                    decision: "",
                    mention: "",
                    commentaire: ""
                  });
                  setShowDecisionModal(true);
                  return;
                }

                // ✅ T1/T2
                if (otherIds.length > 0) {
                  await validerBulletins(otherIds);
                }

                setSelectedRows({});
                reload();
              }}
              className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Valider
            </button>

            <button
              onClick={async () => {
                if (!confirm("Publier les bulletins sélectionnés ?")) return;
                await publierBulletins(selectedIds);
                setSelectedRows({});
                reload();
              }}
              className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Publier
            </button>

          </div>
        </div>
      )}

      {loading && (
        <div className="text-center text-gray-500">
          Chargement…
        </div>
      )}

      {/* MODAL DECISION */}
      {showDecisionModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-[400px] space-y-4">

            <h3 className="font-bold text-lg">
              Décision du conseil
            </h3>

            <select
              onChange={(e) =>
                setDecisionData((prev: any) => ({
                  ...prev,
                  decision: e.target.value
                }))
              }
              className="w-full border p-2 rounded"
            >
              <option value="">Choisir décision</option>
              <option value="PASSE_EN_CLASSE_SUPERIEURE">Passe en classe supérieure</option>
              <option value="RESERVE">Passage avec réserve</option>
              <option value="REDOUBLE">Redouble</option>
            </select>

            <select
              onChange={(e) =>
                setDecisionData((prev: any) => ({
                  ...prev,
                  mention: e.target.value
                }))
              }
              className="w-full border p-2 rounded"
            >
              <option value="">Mention</option>
              <option value="FELICITATIONS">Félicitations</option>
              <option value="ENCOURAGEMENTS">Encouragements</option>
              <option value="AVERTISSEMENT">Avertissement</option>
            </select>

            <textarea
              placeholder="Commentaire"
              className="w-full border p-2 rounded"
              onChange={(e) =>
                setDecisionData((prev: any) => ({
                  ...prev,
                  commentaire: e.target.value
                }))
              }
            />

            <div className="flex justify-end gap-2">

              <button
                onClick={() => {
                  setShowDecisionModal(false);
                  setDecisionData(null);
                }}
                className="px-3 py-1 border rounded"
              >
                Annuler
              </button>

              <button
                onClick={async () => {
                  if (!decisionData?.decision) {
                    alert("Veuillez choisir une décision");
                    return;
                  }

                  await validerBulletinsConseil(
                    decisionData.ids,
                    {
                      decision: decisionData.decision,
                      mention: decisionData.mention,
                      commentaire: decisionData.commentaire
                    }
                  );

                  setShowDecisionModal(false);
                  setDecisionData(null);
                  setSelectedRows({});
                  reload();
                }}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                Valider
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}