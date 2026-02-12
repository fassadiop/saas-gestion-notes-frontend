import api from "./axios";

export interface Personnel {
  id: number;
  username: string;
  email: string;
  role: "DIRECTEUR" | "ENSEIGNANT";
}

export const updatePersonnel = async (
  id: number,
  data: {
    username?: string;
    email?: string;
    role?: string;
    password?: string;
  }
) => {
  return api.put(`/users/${id}/`, data);
};

export const getPersonnel = async () => {
  const res = await api.get<Personnel[]>("/tenant/personnel/");
  return res.data;
};

export const createPersonnel = async (data: {
  username: string;
  email: string;
  role: "DIRECTEUR" | "ENSEIGNANT";
}) => {
  const res = await api.post("/tenant/personnel/", data);
  return res.data;
};

/* ============================
   ACTIVATION / DÉSACTIVATION
============================ */
export const activatePersonnel = async (id: number) => {
  return api.post(`/users/${id}/activate/`);
};

export const deactivatePersonnel = async (id: number) => {
  return api.post(`/users/${id}/deactivate/`);
};