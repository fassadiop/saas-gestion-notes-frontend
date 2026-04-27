import api from "./axios";

export interface Personnel {
  id: number;
  username: string;
  first_name?: string;
  last_name?: string;
  telephone?: string;
  cni?: string;
  email: string;
  role: "DIRECTEUR" | "ENSEIGNANT";
  is_active: boolean;
}

export const updatePersonnel = async (
  id: number,
  data: {
    username?: string;
    first_name?: string;
    last_name?: string;
    telephone?: string;
    cni?: string;
    email?: string;
    role?: string;
    password?: string;
  }
) => {
  return api.patch(`/tenant/personnel/${id}/`, data);
};

export const getPersonnel = async (page: number = 1) => {
  const res = await api.get(`/tenant/personnel/?page=${page}`);
  return res.data;
};

export const createPersonnel = async (data: {
  username: string;
  email: string;
  role: "DIRECTEUR" | "ENSEIGNANT";
}) => {
  const res = await api.post("/tenant/personnel/", data);
  return res.data.results ?? res.data;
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