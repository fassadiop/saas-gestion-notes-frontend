import { useEffect, useState } from "react";
import {
  getTenantDashboard,
  type TenantDashboardStats,
} from "../../services/tenantDashboard.api";

export default function AdminTenantDashboard() {
  const [stats, setStats] = useState<TenantDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTenantDashboard()
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div>Chargement du tableau de bord…</div>;
  }

  if (!stats) {
    return <div>Aucune donnée disponible</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">
        Tableau de bord – Établissement
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          label="Enseignants"
          value={stats.enseignants}
        />
        <StatCard
          label="Élèves"
          value={stats.eleves}
        />
        <StatCard
          label="Classes"
          value={stats.classes}
        />
        <StatCard
          label="Année scolaire active"
          value={stats.annee_active?.libelle ?? "—"}
        />
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: number | string;
}) {
  return (
    <div className="bg-white rounded shadow p-4">
      <div className="text-sm text-gray-500">
        {label}
      </div>
      <div className="text-3xl font-bold mt-2">
        {value}
      </div>
    </div>
  );
}
