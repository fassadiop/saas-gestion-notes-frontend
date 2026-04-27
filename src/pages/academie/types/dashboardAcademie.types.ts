export type KPI = {
  nb_ief: number;
  nb_ecoles: number;
  nb_eleves: number;
  taux_publication: number;
};

export type WorkflowItem = {
  statut: string;
  total: number;
};

export type IEFItem = {
  tenant__inspection__id: number;
  tenant__inspection__nom: string;
  nb_eleves: number;
  moyenne: number;
  taux_reussite: number;
  taux_publication: number;
};

export type Anomalie = {
  type: string;
  inspection: string;
};

export type DashboardAcademieResponse = {
  kpis: KPI;
  workflow: WorkflowItem[];
  iefs: IEFItem[];
  anomalies: Anomalie[];
};