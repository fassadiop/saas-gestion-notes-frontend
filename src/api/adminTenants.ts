import api from "./axios";

export interface AdminTenant {
  id: number;
  username: string;
  email: string;
  role: string;
  tenant: number;
}

export const getAdminTenants = async () => {
  try {
    const res = await api.get("/admin-tenants/");

    console.log("🔥 RAW API =", res.data);
    console.log("🔥 TYPE =", typeof res.data);
    console.log("🔥 IS ARRAY =", Array.isArray(res.data));

    return res.data;
  } catch (err: any) {
    console.error("AUTH ERROR", err.response?.data);
    return [];
  }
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
