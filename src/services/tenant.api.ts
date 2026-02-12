// src/services/tenant.api.ts
import api from "../api/axios";
import type { Tenant } from "../api/tenants";

export const getTenants = async (): Promise<Tenant[]> => {
  const res = await api.get<Tenant[]>("/tenants/");
  return res.data;
};

export const updateTenant = (id: number, data: any) =>
  api.put(`/tenants/${id}/`, data);

export const activateTenant = (id: number) =>
  api.post(`/tenants/${id}/activate/`);

export const deactivateTenant = (id: number) =>
  api.post(`/tenants/${id}/deactivate/`);
