import api from "./axios";
import type { Role } from "../types/user";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  role: Role;
  tenant: number | null;
  first_name: string;
  last_name: string;
  must_change_password: boolean;
}

export const loginApi = async (data: {
  username: string;
  password: string;
}): Promise<{ access: string; user: AuthUser }> => {
  const tokenRes = await api.post("/auth/login/", data);

  const access = tokenRes.data?.access;
  if (!access) {
    throw new Error("Token JWT manquant");
  }

  const userRes = await api.get("/me/", {
    headers: {
      Authorization: `Bearer ${access}`,
    },
  });

  const raw = userRes.data;

  const user: AuthUser = {
    id: raw.id,
    username: raw.username,
    email: raw.email,
    role: raw.role,
    tenant: raw.tenant,

    // 🔥 mapping propre
    first_name: raw.first_name,
    last_name: raw.last_name,
    must_change_password: raw.must_change_password,
  };

  return {
    access,
    user,
  };
};
