// src/pages/directeur/DirecteurDashboard.tsx

import { useEffect, useState, useMemo } from "react";
import api from "../../api/axios";
import { TrendingUp, Users, FileText, Percent } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type Stats = {
  moyenne_generale: number;
  taux_reussite: number;
  bulletins_publies: number;
  effectif: number;
};

type ClasseStats = {
  classe_id: number;
  classe: string;
  moyenne: number;
  effectif: number;
  taux_reussite: number;
};

type Alertes = {
  eleves_en_difficulte: number;
  bulletins_non_publies: number;
  eleves_excellents: number;
};

export default function DashboardDirecteur() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [classes, setClasses] = useState<ClasseStats[]>([]);
  const [alertes, setAlertes] = useState<Alertes | null>(null);
  const [evolution, setEvolution] = useState<any[]>([]);
  const [ranking, setRanking] = useState<any>(null);
  const [classeFilter, setClasseFilter] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [s, c, a, e, r] = await Promise.all([
        api.get("/bulletins/stats/"),
        api.get("/bulletins/stats-par-classe/"),
        api.get("/bulletins/alertes/"),
        api.get("/bulletins/evolution/"),
        api.get("/bulletins/top-eleves/"),
      ]);

      setStats(s.data);
      setClasses(c.data);
      setAlertes(a.data);
      setEvolution(e.data);
      setRanking(r.data);
    } catch (e) {
      console.error("Erreur dashboard:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  /* =========================
     DERIVED DATA
  ========================= */

  const filteredClasses = useMemo(() => {
    if (!classeFilter) return classes;
    return classes.filter(
      (c) => c.classe_id.toString() === classeFilter
    );
  }, [classes, classeFilter]);

  const distribution = useMemo(() => [
    { name: "Faible", value: filteredClasses.filter(c => c.moyenne < 5).length },
    { name: "Moyen", value: filteredClasses.filter(c => c.moyenne >= 5 && c.moyenne < 7).length },
    { name: "Bon", value: filteredClasses.filter(c => c.moyenne >= 7 && c.moyenne < 8).length },
    { name: "Excellent", value: filteredClasses.filter(c => c.moyenne >= 8).length },
  ], [filteredClasses]);

  const topClasse = useMemo(
    () => [...filteredClasses].sort((a, b) => b.moyenne - a.moyenne)[0],
    [filteredClasses]
  );

  const worstClasse = useMemo(
    () => [...filteredClasses].sort((a, b) => a.moyenne - b.moyenne)[0],
    [filteredClasses]
  );

  const COLORS = ["#ef4444", "#f59e0b", "#3b82f6", "#10b981"];

  if (loading) return <p>Chargement dashboard…</p>;

  if (!classes.length) {
    return (
      <div className="text-center text-gray-500 mt-10">
        Aucune donnée disponible
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard Directeur
          </h1>
          <p className="text-sm text-gray-500">
            Suivi des performances académiques en temps réel
          </p>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-4 gap-4">
        <Card
          title="Moyenne générale"
          value={stats?.moyenne_generale}
          icon={TrendingUp}
          color="bg-blue-100 text-blue-600"
        />
        <Card
          title="Taux réussite"
          value={stats?.taux_reussite}
          icon={Percent}
          color="bg-green-100 text-green-600"
        />
        <Card
          title="Bulletins publiés"
          value={stats?.bulletins_publies}
          icon={FileText}
          color="bg-purple-100 text-purple-600"
        />
        <Card
          title="Effectif"
          value={stats?.effectif}
          icon={Users}
          color="bg-gray-100 text-gray-600"
        />
      </div>

      {/* ALERTES */}
      <div className="grid grid-cols-3 gap-4">
        <AlertCard title="Difficulté" value={alertes?.eleves_en_difficulte} color="red" />
        <AlertCard title="Non publiés" value={alertes?.bulletins_non_publies} color="orange" />
        <AlertCard title="Excellents" value={alertes?.eleves_excellents} color="green" />
      </div>
      {alertes && alertes.eleves_en_difficulte > 10 && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl font-semibold">
          ⚠️ Alerte critique : trop d’élèves en difficulté
        </div>
      )}

      {/* FILTRE */}
      <div className="flex items-center gap-2">
      <span className="text-sm text-gray-500">Filtrer :</span>

      <select
        className="border px-3 py-2 rounded-lg"
        onChange={(e) => setClasseFilter(e.target.value)}
      >
        <option value="">Toutes les classes</option>
        {classes.map((c) => (
          <option key={c.classe_id} value={c.classe_id}>
            {c.classe}
          </option>
        ))}
      </select>
    </div>

      {/* TOP / FLOP */}
      <div className="grid grid-cols-2 gap-4">
        <InfoCard title="🏆 Meilleure classe" value={topClasse?.classe} color="green" />
        <InfoCard title="⚠️ Classe à risque" value={worstClasse?.classe} color="red" />
      </div>

      {/* RANKING */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* ================= TOP ÉLÈVES ================= */}
        <div className="bg-white rounded-2xl shadow p-5">
          <h3 className="text-lg font-semibold mb-4 flex items-center justify-between">
            <span>🏆 Top élèves</span>
            <span className="text-sm text-gray-500">
              Performance élevée
            </span>
          </h3>

          <div className="space-y-3">
            {ranking?.top?.map((e: any, i: number) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-3">

                  {/* RANK */}
                  <div
                    className={`w-8 h-8 flex items-center justify-center rounded-full text-white text-sm font-bold
                    ${
                      i === 0
                        ? "bg-yellow-500"
                        : i === 1
                        ? "bg-gray-400"
                        : i === 2
                        ? "bg-orange-400"
                        : "bg-gray-300"
                    }`}
                  >
                    {i + 1}
                  </div>

                  {/* INFOS */}
                  <div>
                    <div className="font-semibold">
                      {e.nom} {e.prenom}
                    </div>

                    <div className="text-xs text-gray-500">
                      {e.classe} • {e.trimestre}è trimestre
                    </div>
                  </div>
                </div>

                {/* MOYENNE */}
                <div
                  className={`text-sm font-bold px-3 py-1 rounded-full
                    ${
                      e.moyenne >= 7
                        ? "bg-green-100 text-green-700"
                        : e.moyenne >= 5
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                >
                  {e.moyenne}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= FLOP ================= */}
        <div className="bg-white rounded-2xl shadow p-5">
          <h3 className="text-lg font-semibold mb-4 flex items-center justify-between">
            <span>⚠️ Élèves en difficulté</span>
            <span className="text-sm text-gray-500">
              À surveiller
            </span>
          </h3>

          <div className="space-y-3">
            {ranking?.flop?.map((e: any, i: number) => (
              <div
                key={i}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-red-50 transition"
              >
                <div>
                  <div className="font-medium">
                    {e.nom} {e.prenom}
                  </div>

                  <div className="text-xs text-gray-500">
                    {e.classe} • {e.trimestre}è trimestre
                  </div>
                </div>

                <div
                  className={`text-sm font-bold px-3 py-1 rounded-full
                    ${
                      e.moyenne >= 7
                        ? "bg-green-100 text-green-700"
                        : e.moyenne >= 5
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                >
                  {e.moyenne}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GRAPHIQUES */}
      <div className="grid grid-cols-2 gap-4">

        <div className="bg-white rounded-xl shadow border p-4">
        <h3 className="font-semibold mb-2">
          Réussite par classe
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={filteredClasses}>
            <XAxis dataKey="classe" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="taux_reussite" />
          </BarChart>
        </ResponsiveContainer>
      </div>

        <div className="bg-white rounded-xl shadow border p-4">
        <h3 className="font-semibold mb-2">
          Distribution des performances
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={distribution} dataKey="value">
              {distribution.map((_, i) => (
                <Cell key={i} fill={COLORS[i]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      </div>

      {/* EVOLUTION */}
      <div className="bg-white rounded-xl shadow border p-4">
      <h3 className="font-semibold mb-2">
        Évolution des moyennes
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={evolution}>
          <XAxis dataKey="trimestre" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="moyenne" />
        </BarChart>
      </ResponsiveContainer>
    </div>

    </div>
  );
}

/* COMPONENTS */

function Card({ title, value, icon: Icon, color }: any) {
  const trend = typeof value === "number"
  ? value >= 7 ? "↑" : value < 5 ? "↓" : "→"
  : "";

  return (
    <div className="bg-white p-4 rounded-xl shadow border flex items-center justify-between hover:shadow-md transition">
      
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={18} />
        </div>

        <div>
          <div className="text-sm text-gray-500">{title}</div>
          <div className="text-xl font-bold text-gray-800">
            {typeof value === "number"
              ? value.toFixed(2)
              : value ?? 0}
          </div>
        </div>
      </div>

      <div className="text-gray-400 text-lg">{trend}</div>

    </div>
  );
}

function AlertCard({ title, value, color }: any) {
  const styles: any = {
    red: "bg-red-50 text-red-700 border-red-200",
    orange: "bg-orange-50 text-orange-700 border-orange-200",
    green: "bg-green-50 text-green-700 border-green-200",
  };

  return (
    <div className={`p-4 rounded-xl border ${styles[color]}`}>
      <div className="text-sm">{title}</div>
      <div className="text-xl font-bold mt-1">
        {value ?? 0}
      </div>
    </div>
  );
}

function InfoCard({ title, value, color }: any) {
  const styles: any = {
    red: "text-red-700",
    green: "text-green-700",
  };

  return (
    <div className="bg-white p-4 rounded-xl border shadow">
      <div className="text-sm text-gray-500">{title}</div>
      <div className={`font-bold text-lg ${styles[color]}`}>
        {value}
      </div>
    </div>
  );
}