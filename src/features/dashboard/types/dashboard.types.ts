export interface KPI {
  nb_ecoles: number;
  nb_eleves: number;
  nb_bulletins: number;
  taux_publication: number;
}

export interface WorkflowItem {
  statut: string;
  total: number;
}

export interface EcolePerformance {
  tenant__id: number;
  tenant__nom: string;
  nb_eleves: number;
  moyenne: number;
  taux_reussite: number;
  taux_publication: number;
}

export interface Anomalie {
  type: string;
  ecole: string;
}

export interface ValidationStat {
  action: string;
  total: number;
}

export interface DashboardIEFResponse {
  kpis: KPI;
  workflow: WorkflowItem[];
  ecoles: EcolePerformance[];
  anomalies: Anomalie[];
  validations: ValidationStat[];
}