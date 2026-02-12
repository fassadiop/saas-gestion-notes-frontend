import api from "./axios";

export interface Tenant {
  id: number;
  nom: string;
  code: string;
  localisation: string;
  is_active: boolean;
  date_creation: string;
}

export const getTenants = async () => {
  const res = await api.get<Tenant[]>("/tenants/");
  return res.data;
};

export const createTenant = async (data: Partial<Tenant>) => {
  const res = await api.post("/tenants/", data);
  return res.data;
};

export const updateTenant = async (id: number, data: Partial<Tenant>) => {
  return api.put(`/tenants/${id}/`, data);
};

export const toggleTenant = async (tenant: Tenant) => {
  return updateTenant(tenant.id, { is_active: !tenant.is_active });
};
