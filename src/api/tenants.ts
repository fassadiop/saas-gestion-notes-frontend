import api from "./axios";

export interface Tenant {
  id: number;
  nom: string;
  code: string;
  localisation: string;
  actif: boolean; // ✅ aligné backend
  date_creation: string;
  academie: string;
  inspection: string;

  academie_nom?: string;
  inspection_nom?: string;
  type?: "PUBLIC" | "PRIVE";
}

export const getTenants = async () => {
  const res = await api.get("/tenants/");
  return res.data.results;
};

export const createTenant = async (data: {
  nom: string;
  code: string;
  localisation?: string;
  type: "PUBLIC" | "PRIVE";
  academie?: number;
  inspection?: number;
  actif?: boolean;
}) => {
  const res = await api.post("/tenants/", data);
  return res.data.results ?? res.data;
};

export const updateTenant = async (
  id: number,
  data: Partial<Tenant>
) => {
  const res = await api.put(`/tenants/${id}/`, data);
  return res.data;
};

export const toggleTenant = async (tenant: Tenant) => {
  return updateTenant(tenant.id, { actif: !tenant.actif });
};
