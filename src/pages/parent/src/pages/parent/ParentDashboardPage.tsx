// src/pages/parent/ParentDashboardPage.tsx

import { useEffect, useState } from "react";
import { getParentDashboard } from "../../../../../api/parent";

export default function ParentDashboardPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEleve, setSelectedEleve] = useState<string | null>(null);

  useEffect(() => {
    getParentDashboard()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  const eleves = data.map((d) => ({
    id: d.eleve_id,
    nom: d.eleve_nom,
    prenom: d.eleve_prenom,
  }));

  const filtered = selectedEleve
    ? data.filter((d) => d.eleve_id === Number(selectedEleve))
    : data;

  if (loading) {
    return (
      <div className="p-6 space-y-4 animate-pulse">
        <div className="h-6 w-1/3 bg-gray-200 rounded" />
        <div className="h-40 bg-gray-200 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 max-w-6xl mx-auto">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            📊 Tableau de bord
          </h1>
          <p className="text-gray-500">
            Suivi académique intelligent
          </p>
        </div>

        {eleves.length > 1 && (
          <select
            value={selectedEleve ?? ""}
            onChange={(e) => setSelectedEleve(e.target.value || null)}
            className="px-4 py-2 border rounded-xl shadow-sm"
          >
            <option value="">Tous les enfants</option>
            {eleves.map((e) => (
              <option key={e.id} value={e.id}>
                {e.prenom} {e.nom}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* DASHBOARD */}
      {filtered.map((d) => (
        <div
          key={d.eleve_id}
          className="bg-white rounded-2xl shadow-lg border p-6 space-y-6"
        >

          {/* HEADER ELEVE */}
          <div className="flex justify-between items-center">

            <div>
              <h2 className="text-xl font-semibold text-gray-800">
                👦 {d.eleve_prenom} {d.eleve_nom}
              </h2>
              <p className="text-sm text-blue-600 font-medium">
                {d.classe}
              </p>
            </div>

            <div className="text-right">
              <p className="text-3xl font-bold text-blue-600">
                {d.moyenne_actuelle}/10
              </p>
              <p className="text-sm text-gray-500">
                Rang {d.rang} / {d.effectif}
              </p>
            </div>

          </div>

          {/* KPI CARDS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <KpiCard label="Moyenne" value={`${d.moyenne_actuelle}/10`} />
            <KpiCard label="Rang" value={d.rang} />
            <KpiCard label="Effectif" value={d.effectif} />
            <KpiCard
              label="Tendance"
              value={trend(d.evolution_moyenne)}
              color="blue"
            />

          </div>

          {/* EVOLUTION VISUELLE */}
          <Card title="📈 Évolution">
            <div className="flex gap-2">
                {d.evolution_moyenne.map((m: number, i: number) => (
                <div
                    key={i}
                    className="flex-1 text-center bg-gray-50 p-2 rounded space-y-1"
                >
                    {/* TRIMESTRE */}
                    <p className="text-xs text-gray-500 font-medium">
                    T{i + 1}
                    </p>

                    {/* NOTE */}
                    <p className="text-sm font-semibold text-gray-800">
                    {m}
                    </p>
                </div>
                ))}
            </div>
          </Card>

          {/* MATIERES */}
          <Card title="📚 Matières">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {d.matieres.map((m: any, i: number) => (
                <div
                  key={i}
                  className="flex justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
                >
                  <span className="text-sm">{m.nom}</span>
                  <span className={`font-semibold ${getColor(m.moyenne)}`}>
                    {m.moyenne}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* ALERTES */}
          {d.alertes.length > 0 && (
            <Card title="⚠️ Alertes">
              <div className="space-y-2">
                {d.alertes.map((a: string, i: number) => (
                  <div
                    key={i}
                    className="bg-red-50 border border-red-200 text-red-600 px-3 py-2 rounded-lg text-sm"
                  >
                    {a}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* ACTIVITES */}
          <Card title="🔔 Activité récente">
            <div className="space-y-2">
              {d.activites.map((a: string, i: number) => (
                <div
                  key={i}
                  className="text-sm text-gray-600 border-l-2 border-blue-500 pl-3"
                >
                  {a}
                </div>
              ))}
            </div>
          </Card>

        </div>
      ))}
    </div>
  );
}

/* ========================= */

function Card({ title, children }: any) {
  return (
    <div className="bg-gray-50 p-4 rounded-xl border">
      <h3 className="font-semibold mb-3 text-gray-700">{title}</h3>
      {children}
    </div>
  );
}

function KpiCard({ label, value, color = "blue" }: any) {
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-4 rounded-xl border shadow-sm">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-lg font-bold text-gray-800">{value}</p>
    </div>
  );
}

function getColor(note: number) {
  if (note < 5) return "text-red-600";
  if (note < 6) return "text-orange-500";
  return "text-green-600";
}

function trend(values: number[]) {
  if (values.length < 2) return "-";
  const last = values[values.length - 1];
  const prev = values[values.length - 2];

  if (last > prev) return "📈";
  if (last < prev) return "📉";
  return "➖";
}