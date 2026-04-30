// src/pages/enseignant/EnseignantDashboard.tsx

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getClassesEnseignant,
  getDashboardEnseignant,
  type Classe,
  type DashboardEnseignant,
} from "../../api/enseignant";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function EnseignantDashboard() {
  const [classes, setClasses] = useState<Classe[]>([]);
  const [dashboard, setDashboard] = useState<DashboardEnseignant | null>(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const garcons = dashboard?.repartition?.garcons || 0;
  const filles = dashboard?.repartition?.filles || 0;
  const total = garcons + filles || 1;

  useEffect(() => {
    setLoading(true);

    Promise.allSettled([
      getClassesEnseignant(),
      getDashboardEnseignant(),
    ]).then(([classesRes, dashboardRes]) => {
      if (classesRes.status === "fulfilled") {
        setClasses(classesRes.value);
      }

      if (dashboardRes.status === "fulfilled") {
        setDashboard(dashboardRes.value);
      } else {
        console.error("Dashboard error:", dashboardRes.reason);
      }

      setLoading(false);
    });
  }, []);

  /* =========================
     LOADING PREMIUM
  ========================= */
  if (loading) {
    return (
      <div className="p-6 space-y-6 animate-pulse">
        <div className="h-8 w-1/3 bg-gray-200 rounded" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-gray-200 rounded-2xl" />
          ))}
        </div>
        <div className="h-64 bg-gray-200 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-6">

      <div className="flex items-center justify-between">

        {/* LEFT */}
        <div>
          <h1 className="text-3xl font-bold">
            Bonjour 👋
          </h1>
          <p className="text-gray-500">
            Vue globale de vos performances pédagogiques
          </p>
        </div>

        {/* RIGHT (ACTIONS) */}
        <div className="flex gap-4">

          <button
            onClick={() => {
              if (classes.length === 0) return;

              if (classes.length === 1) {
                navigate(`/enseignant/classes/${classes[0].id}/eleves`);
              } else {
                document
                  .getElementById("classes-section")
                  ?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="px-5 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 disabled:opacity-50"
            disabled={classes.length === 0}
          >
            ➕ Saisir les notes
          </button>

          <button
            onClick={() => navigate("/enseignant/bulletins")}
            className="px-5 py-3 bg-blue-100 rounded-xl hover:bg-gray-200"
          >
            📄 Voir les bulletins
          </button>

        </div>

      </div>

      {/* =========================
          KPI PREMIUM
      ========================= */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KpiCard title="Classes" value={classes.length} />
        <KpiCard title="Élèves" value={dashboard?.total_eleves || 0} />
        <KpiCard
          title="Moyenne classe"
          value={dashboard?.moyenne_classe ?? "--"}
        />
        <KpiCard
          title="Taux réussite"
          value={
            dashboard?.taux_reussite
              ? `${dashboard.taux_reussite}%`
              : "--"
          }
          color="green"
        />
      </div>

      {/* =========================
          GRID PRINCIPAL
      ========================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Répartition */}
        <div className="bg-white p-5 rounded-2xl border shadow-sm">
          <h3 className="font-semibold mb-4">Répartition élèves</h3>

          <Bar
            label="Garçons"
            value={garcons}
            percent={(garcons / total) * 100}
            color="blue"
          />

          <Bar
            label="Filles"
            value={filles}
            percent={(filles / total) * 100}
            color="pink"
          />
        </div>

        {/* Top élèves */}
        <div className="bg-white p-5 rounded-2xl border shadow-sm">
          <h3 className="font-semibold mb-4">🏆 Top élèves</h3>

          {dashboard?.top5?.map((e: any, i: number) => (
            <div
              key={e.eleve_id}
              className="flex justify-between items-center text-sm py-1"
            >
              <div className="flex gap-2">
                <span className="font-bold w-5">{i + 1}</span>
                <span>
                  {e.eleve__prenom} {e.eleve__nom}
                </span>
              </div>

              <span className="text-green-600 font-bold">
                {e.moyenne?.toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-4">

  {/* 🔴 EN DIFFICULTÉ */}
  <div className="bg-red-50 p-5 rounded-2xl border border-red-200">
    <h3 className="font-semibold text-red-600 mb-3">
      🔴 Élèves en difficulté
    </h3>

    {dashboard?.en_difficulte?.length === 0 && (
      <p className="text-sm text-gray-500">
        Aucun élève en difficulté
      </p>
    )}

    {dashboard?.en_difficulte?.map((e: any) => (
      <div key={e.eleve_id} className="flex justify-between text-sm py-1">
        <span>
          {e.eleve__prenom} {e.eleve__nom}
        </span>
        <span className="text-red-600 font-bold">
          {e.moyenne?.toFixed(2)}
        </span>
      </div>
    ))}
  </div>

  {/* 🟠 À SURVEILLER */}
  <div className="bg-orange-50 p-5 rounded-2xl border border-orange-200">
    <h3 className="font-semibold text-orange-600 mb-3">
      🟠 À surveiller
    </h3>

    {(dashboard as any)?.a_surveiller?.length === 0 && (
      <p className="text-sm text-gray-500">
        Aucun élève à surveiller
      </p>
    )}

    {(dashboard as any)?.a_surveiller?.map((e: any) => (
      <div key={e.eleve_id} className="flex justify-between text-sm py-1">
        <span>
          {e.eleve__prenom} {e.eleve__nom}
        </span>
        <span className="text-orange-600 font-bold">
          {e.moyenne?.toFixed(2)}
        </span>
      </div>
    ))}
  </div>

  {/* ⚫ SANS NOTES */}
  <div className="bg-gray-50 p-5 rounded-2xl border">
    <h3 className="font-semibold mb-3">
      ⚫ Élèves sans notes
    </h3>

    {(dashboard as any)?.sans_notes?.length === 0 && (
      <p className="text-sm text-gray-500">
        Tous les élèves ont des notes
      </p>
    )}

    {(dashboard as any)?.sans_notes?.map((e: any, i: number) => (
      <div key={i} className="text-sm py-1">
        {e.prenom} {e.nom}
      </div>
    ))}
  </div>

</div>
      </div>

      {/* =========================
          GRAPH
      ========================= */}
      <div className="bg-white p-5 rounded-2xl border shadow-sm">
        <h3 className="font-semibold mb-4">
          📈 Évolution des moyennes
        </h3>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={dashboard?.evolution || []}>
            <XAxis dataKey="trimestre" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="moyenne"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      

      {/* =========================
          CLASSES
      ========================= */}
      {/* <div>
        <h2 className="text-xl font-semibold mb-4">
          Mes classes
        </h2>

        {classes.length === 0 ? (
          <p className="text-gray-500">
            Aucune classe affectée
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {classes.map((c) => (
              <div
                key={c.id}
                onClick={() =>
                  navigate(`/enseignant/classes/${c.id}/eleves`)
                }
                className="group p-5 rounded-2xl border bg-white shadow-sm hover:shadow-lg transition cursor-pointer"
              >
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-lg">
                    {c.nom}
                  </h2>
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-600">
                    Active
                  </span>
                </div>

                <p className="text-sm text-gray-500 mt-1">
                  {c.effectif_prevu || 0} élèves
                </p>

                <div className="mt-4 text-sm text-blue-600 opacity-0 group-hover:opacity-100 transition">
                  Accéder →
                </div>
              </div>
            ))}
          </div>
        )}
      </div> */}

    </div>
  );
}

/* =========================
   COMPONENTS
========================= */

function KpiCard({
  title,
  value,
  color = "blue",
}: {
  title: string;
  value: any;
  color?: "blue" | "green";
}) {
  const colorClass =
    color === "green"
      ? "text-green-600"
      : "text-blue-600";
  return (
    <div className="p-5 rounded-2xl bg-white border shadow-sm hover:shadow-md transition">
      <p className="text-sm text-gray-500">{title}</p>
      <p className={`text-3xl font-bold mt-2 ${colorClass}`}>
        {value}
      </p>
    </div>
  );
}

function Bar({
  label,
  value,
  percent,
  color,
}: {
  label: string;
  value: number;
  percent: number;
  color: "blue" | "pink";
}) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span>{value}</span>
      </div>

      <div className="h-2 rounded bg-gray-100">
        <div
          className={`h-2 rounded ${
            color === "blue" ? "bg-blue-500" : "bg-pink-500"
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}