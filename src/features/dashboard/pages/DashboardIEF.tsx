import { useEffect, useState } from "react";
import { fetchDashboardIEF } from "../services/dashboardApi";
import type { DashboardIEFResponse } from "../types/dashboard.types";

import KPICard from "../components/KPICard";
import WorkflowChart from "../components/WorkflowChart";
import EcolesTable from "../components/EcolesTable";
import AnomaliesPanel from "../components/AnomaliesPanel";

const DashboardIEF = () => {
  const [data, setData] = useState<DashboardIEFResponse | null>(null);

  useEffect(() => {
    fetchDashboardIEF().then(setData);
  }, []);

  if (!data) return <div>Chargement...</div>;

  return (
    <div className="space-y-6">
      {/* KPI */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard title="Écoles" value={data.kpis.nb_ecoles} />
        <KPICard title="Élèves" value={data.kpis.nb_eleves} />
        <KPICard title="Bulletins" value={data.kpis.nb_bulletins} />
        <KPICard title="% Publication" value={data.kpis.taux_publication} />
      </div>

      {/* Workflow */}
      <WorkflowChart data={data.workflow} />

      {/* Table */}
      <EcolesTable data={data.ecoles} />

      {/* Anomalies */}
      <AnomaliesPanel data={data.anomalies} />
    </div>
  );
};

export default DashboardIEF;