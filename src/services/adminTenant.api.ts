// src/services/adminTenant.api.ts

import api from "../api/axios";
import type { Tenant } from "../api/tenants";

export interface AdminTenant {
  id: number;
  username: string;
  email: string;
  actif: boolean;
  tenant: number;   
  tenant_nom: string;
}

export const createAdminTenant = (data: {
  username: string;
  email: string;
  password: string;
  role: "ADMIN_TENANT";
  tenant_id: number | "";
}) => api.post("/users/", data);


export const getTenants = async (): Promise<Tenant[]> => {
  const res = await api.get<Tenant[]>("/tenants/");
  return res.data;
};

export const getAdminTenants = async (): Promise<AdminTenant[]> => {
  const res = await api.get("/admin-tenants/");
  return res.data;
};

export const activateAdminTenant = (id: number) =>
  api.post(`/admin-tenants/${id}/activate/`);

export const deactivateAdminTenant = (id: number) =>
  api.post(`/admin-tenants/${id}/deactivate/`);

export const updateAdminTenant = (id: number, data: Partial<AdminTenant>) =>
  api.put(`/admin-tenants/${id}/`, data);
