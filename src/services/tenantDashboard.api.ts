import api from "../api/axios";

export interface TenantDashboardStats {
  enseignants: number;
  eleves: number;
  classes: number;
  annee_active: {
    id: number;
    libelle: string;
  } | null;
}

export const getTenantDashboard = async (): Promise<TenantDashboardStats> => {
  const res = await api.get<TenantDashboardStats>("/tenant/dashboard/");
  return res.data;
};
