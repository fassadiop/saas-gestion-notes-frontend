// src/pages/parent/BulletinsParentPage.tsx

import { useEffect, useState } from "react";
import {
  getParentBulletins,
  downloadBulletinPdf,
  type BulletinParent,
} from "../../api/parent";

export default function BulletinsParentPage() {
  const [bulletins, setBulletins] = useState<BulletinParent[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedTrimestre, setSelectedTrimestre] = useState<string | null>(null);
  const [selectedEleve, setSelectedEleve] = useState<string | null>(null);

  /* =========================
     LOAD DATA
  ========================= */
  useEffect(() => {
    getParentBulletins()
      .then((data) => {
        setBulletins(data);

        if (data.length > 0) {
          setSelectedTrimestre(data[0].trimestre);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  /* =========================
     TRIMESTRES
  ========================= */
  const trimestres = Array.from(
    new Set(bulletins.map((b) => b.trimestre))
  ).sort();

  /* =========================
     ÉLÈVES (SAFE)
  ========================= */
  const eleves = Array.from(
    new Map(
      bulletins.map((b) => [
        b.eleve_id,
        {
          id: b.eleve_id,
          prenom: b.eleve_prenom,
          nom: b.eleve_nom,
        },
      ])
    ).values()
  );

  /* =========================
     FILTRE
  ========================= */
  const filteredBulletins = bulletins.filter(
    (b) =>
      b.trimestre === selectedTrimestre &&
      (!selectedEleve ||
        b.eleve_id === Number(selectedEleve))
  );

  /* =========================
     GROUP BY ÉLÈVE (SAFE)
  ========================= */
  const bulletinsByEleve = filteredBulletins.reduce((acc, b) => {
    const key = b.eleve_id;

    if (!acc[key]) acc[key] = [];
    acc[key].push(b);

    return acc;
  }, {} as Record<string, BulletinParent[]>);

  /* =========================
     LOADING
  ========================= */
  if (loading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-6 w-1/3 bg-gray-200 rounded" />
        <div className="h-40 bg-gray-200 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-3 max-w-5xl mx-auto">

      {/* HEADER + FILTRES */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold">📊 Suivi scolaire</h1>
          <p className="text-gray-500">
            Consultez les performances de vos enfants
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">

          {/* Trimestre */}
          {trimestres.length > 0 && (
            <select
              value={selectedTrimestre ?? ""}
              onChange={(e) => setSelectedTrimestre(e.target.value)}
              className="px-4 py-2 border rounded-lg"
            >
              {trimestres.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          )}

          {/* Élève */}
          {eleves.length > 1 && (
            <select
              value={selectedEleve ?? ""}
              onChange={(e) =>
                setSelectedEleve(e.target.value || null)
              }
              className="px-4 py-2 border rounded-lg"
            >
              <option value="">Tous les enfants</option>

              {eleves.map((e) => (
                <option key={e.id} value={e.id}>
                  {`${e.prenom || ""} ${e.nom || ""}`.trim()}
                </option>
              ))}

            </select>
          )}

        </div>
      </div>

      {/* EMPTY */}
      {bulletins.length === 0 ? (
        <div className="bg-white p-6 rounded-2xl shadow text-center text-gray-500">
          Aucun bulletin publié
        </div>
      ) : Object.keys(bulletinsByEleve).length === 0 ? (
        <div className="text-gray-500 text-sm">
          Aucun bulletin pour ce filtre
        </div>
      ) : (

        <div className="space-y-8">

          {/* PAR ÉLÈVE */}
          {Object.entries(bulletinsByEleve).map(
            ([eleveNom, bulletinsEleve]) => (
              <div key={eleveNom} className="space-y-4">

                {/* HEADER ÉLÈVE */}
                <div className="flex justify-between items-center border-b pb-2">
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                      👦 {bulletinsEleve[0]
                        ? `${bulletinsEleve[0].eleve_prenom} ${bulletinsEleve[0].eleve_nom}`
                        : `Élève #${eleveNom}`}
                    </h2>
                    <p className="text-sm text-blue-500">
                      {bulletinsEleve[0]?.classe}
                    </p>
                  </div>

                  <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                    {bulletinsEleve.length} bulletin(s)
                  </span>
                </div>

                {/* BULLETINS */}
                {bulletinsEleve.map((b) => (
                  <div
                    key={b.id}
                    className="bg-white rounded-2xl border shadow-sm overflow-hidden"
                  >

                    {/* HEADER CARD */}
                    <div className="p-5 flex justify-between items-center border-b">
                      <p className="text-sm text-gray-500">
                        {b.classe} • {b.trimestre}
                      </p>

                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">
                          {b.moyenne_sur_10}/10
                        </p>
                        <p className="text-sm text-gray-500">
                          Rang {b.rang}e
                        </p>
                      </div>
                    </div>

                    {/* STATS */}
                    <div className="p-5 grid grid-cols-2 md:grid-cols-4 text-center gap-4">
                      <Stat label="Moyenne" value={`${b.moyenne_sur_10}/10`} />
                      <Stat label="Rang" value={`${b.rang}e`} />
                      <Stat label="Classe" value={b.classe} />
                      <Stat label="Trimestre" value={b.trimestre} />
                    </div>

                    {/* NOTES */}
                    {b.notes.length > 0 && (
                      <div className="px-5 pb-5">
                        <h3 className="font-semibold mb-3">
                          📘 Détail des notes
                        </h3>

                        <div className="space-y-2">
                          {b.notes.map((n, idx) => (
                            <div
                              key={idx}
                              className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                            >
                              <span>{n.libelle}</span>
                              <span className={getNoteColor(n.valeur)}>
                                {n.valeur}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* ACTION */}
                    <div className="p-5 border-t flex justify-end">
                      <button
                        onClick={async () => {
                          const blob = await downloadBulletinPdf(b.id);
                          const url = window.URL.createObjectURL(blob);

                          const a = document.createElement("a");
                          a.href = url;
                          a.download = `bulletin_${b.id}.pdf`;
                          document.body.appendChild(a);
                          a.click();
                          a.remove();

                          window.open(url);
                        }}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                      >
                        📄 Télécharger
                      </button>
                    </div>

                  </div>
                ))}

              </div>
            )
          )}

        </div>
      )}

    </div>
  );
}

/* =========================
   COMPONENTS
========================= */

function Stat({ label, value }: { label: string; value: any }) {
  return (
    <div className="bg-gray-50 p-3 rounded-lg text-center">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}

function getNoteColor(note: number) {
  if (note < 5) return "text-red-600";
  if (note < 6) return "text-orange-500";
  return "text-green-600";
}