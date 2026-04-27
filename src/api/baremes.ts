// src/api/baremes.ts

import api from "./axios";

export interface Bareme {
  id: number;
  classe: number;
  classe_nom: string;
  annee: number;
  annee_nom: string;
  type: string;
  composante: number | null;
  composante_nom: string;
  matiere: number | null;
  matiere_nom: string;
  valeur_max: number;
}

export const getBaremes = async (): Promise<Bareme[]> => {
  const res = await api.get("/tenant/baremes/");
  return res.data.results ?? res.data;
};

export const createBareme = async (data: {
  classe: number;
  matiere?: number;
  composante?: number;
  valeur_max: number;
  annee: number;
}) => {
  const res = await api.post("/tenant/baremes/", data);
  return res.data.results ?? res.data;
};

export const deleteBareme = async (id: number) => {
  await api.delete(`/tenant/baremes/${id}/`);
};