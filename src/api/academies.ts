// src/api/academies.ts

import api from "./axios";

export interface Academie {
  id: number;
  nom: string;
  code: string;
  region: string;
  actif: boolean;
}

export const getAcademies = async () => {
  const res = await api.get("/academies/");
  return res.data.results ?? res.data;
};

export const createAcademie = async (data: Partial<Academie>) => {
  const res = await api.post("/academies/", data);
  return res.data;
};

export const updateAcademie = async (
  id: number,
  data: Partial<Academie>
) => {
  const res = await api.put(`/academies/${id}/`, data);
  return res.data;
};

export const deleteAcademie = async (id: number) => {
  return api.delete(`/academies/${id}/`);
};