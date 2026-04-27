import api from "./axios";

export interface Composante {
  id: number;
  nom: string;
  type: "RESSOURCE" | "COMPETENCE";
  matiere: number;
}

export const getComposantes = async (matiereId: number) => {
  const res = await api.get(`/tenant/composantes/?matiere=${matiereId}`);
  return res.data.results ?? res.data;
};

export const createComposante = async (data: Partial<Composante>) =>
  api.post("/tenant/composantes/", data);

export const updateComposante = async (
  id: number,
  data: { nom: string; type: "RESSOURCE" | "COMPETENCE" }
) => {
  const res = await api.patch(`/tenant/composantes/${id}/`, data);
  return res.data.results ?? res.data;
};

export const deleteComposante = async (id: number) =>
  api.delete(`/tenant/composantes/${id}/`);
