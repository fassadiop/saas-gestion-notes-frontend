import api from "../api/axios";

export interface Personnel {
  id: number;
  username: string;
  email: string;
  role: "DIRECTEUR" | "ENSEIGNANT" | "PARENT";
  is_active: boolean;
}

export const getPersonnel = async (): Promise<Personnel[]> => {
  const res = await api.get<Personnel[]>("/tenant/personnel/");
  return res.data;
};

export const createPersonnel = (data: Partial<Personnel>) =>
  api.post("/tenant/personnel/", data);

export const updatePersonnel = (id: number, data: Partial<Personnel>) =>
  api.put(`/tenant/personnel/${id}/`, data);

export const activatePersonnel = (id: number) =>
  api.post(`/tenant/personnel/${id}/activate/`);

export const deactivatePersonnel = (id: number) =>
  api.post(`/tenant/personnel/${id}/deactivate/`);

export interface CreatePersonnelPayload {
  username: string;
  email: string;
  role: "DIRECTEUR" | "ENSEIGNANT" | "PARENT";
  password: string;
}
