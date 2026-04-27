// src/pages/academie/DashboardAcademie.tsx

import { useEffect, useState } from "react";
import { fetchDashboardAcademie } from "./services/dashboardAcademieApi";
import type { DashboardAcademieResponse } from "./types/dashboardAcademie.types";

import KPICard from "./components/KPICard";
import WorkflowChart from "./components/WorkflowChart";
import IEFDataTable from "./components/IEFTable";
import AnomaliesPanel from "./components/AnomaliesPanel";

const DashboardAcademie = () => {
  
  const [data, setData] = useState<DashboardAcademieResponse | null>(null);

  useEffect(() => {
    fetchDashboardAcademie().then(setData);
  }, []);

  if (!data) return <div>Chargement...</div>;

  return (
    <div className="space-y-6">

      {/* KPI */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard title="IEF" value={data.kpis.nb_ief} />
        <KPICard title="Écoles" value={data.kpis.nb_ecoles} />
        <KPICard title="Élèves" value={data.kpis.nb_eleves} />
        <KPICard title="% Publication" value={data.kpis.taux_publication} />
      </div>

      {/* Workflow */}
      <WorkflowChart data={data.workflow} />

      {/* Table IEF */}
      <IEFDataTable data={data.iefs} />

      {/* Anomalies */}
      <AnomaliesPanel data={data.anomalies} />

    </div>
  );
};

export default DashboardAcademie;