import { useEffect, useState } from "react";
import api from "../../api/axios";

import KPICard from "./components/KPICard";
import WorkflowChart from "./components/WorkflowChart";
import AnomaliesPanel from "./components/AnomaliesPanel";
import AcademieDataTable from "./components/AcademieDataTable";

const DashboardNational = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get("/dashboard/national/")
      .then(res => setData(res.data));
  }, []);

  if (!data) return <div>Chargement...</div>;

  return (
    <div className="space-y-6">

      {/* KPI */}
      <div className="grid grid-cols-4 gap-4">
        <KPICard title="Académies" value={data.kpis.nb_academies} />
        <KPICard title="Écoles" value={data.kpis.nb_ecoles} />
        <KPICard title="Élèves" value={data.kpis.nb_eleves} />
        <KPICard title="% Publication" value={data.kpis.taux_publication} />
      </div>

      {/* Anomalies */}
      <AnomaliesPanel data={data.anomalies} />

      {/* Workflow */}
      <WorkflowChart data={data.workflow} />

      {/* Table Académies */}
      <AcademieDataTable data={data.academies} />

    </div>
  );
};

export default DashboardNational;