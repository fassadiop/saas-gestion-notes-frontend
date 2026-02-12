import api from "./axios";
import type { Role } from "../types/user";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  role: Role;
  tenant: number | null;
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

  return {
    access,
    user: userRes.data as AuthUser, // typé correctement maintenant
  };
};
