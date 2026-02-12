import api from "./axios";

export interface AdminTenant {
  id: number;
  username: string;
  email: string;
  role: string;
  tenant: number;
}

export const getAdminTenants = async (): Promise<AdminTenant[]> => {
  const res = await api.get("/users/?role=ADMIN_TENANT");
  return res.data;
};

export const createAdminTenant = async (data: {
  username: string;
  email: string;
  password: string;
  role: string;
  tenant: number;
}) => {
  return api.post("/users/", {
    ...data,
    role: "ADMIN_TENANT",
  });
};
