// src/api/matieres.ts

import api from "./axios";

export interface Matiere {
  id: number;
  nom: string;
  ordre_affichage: number;
  actif: boolean;
  type_evaluation: "PAR_COMPOSANTE" | "DIRECTE";
}

export interface MatiereAvecMeta extends Matiere {
  composantes?: Composante[];
  composantes_count?: number;
  has_composantes?: boolean;
  est_evaluable?: boolean;
}

export interface Composante {
  id: number;
  nom: string;
  type: "RESSOURCE" | "COMPETENCE";
  matiere: number;
}

export const getMatieres = async () => {
  const res = await api.get("/tenant/matieres/");
  return res.data.results ?? res.data;
};

export const getMatieresAdmin = async () => {
  const res = await api.get("/tenant/matieres/");

  return res.data.results ?? res.data;
};

export const createMatiere = async (data: {
  nom: string;
  ordre_affichage: number;
  actif?: boolean;
}) => {
  const res = await api.post("/tenant/matieres/", data);
  return res.data.results ?? res.data;
};

export const getComposantes = async (matiereId: number) => {
  const res = await api.get(
    `/tenant/matieres/${matiereId}/composantes/`
  );
  return res.data.results ?? res.data;
};

export const createComposante = async (data: {
  nom: string;
  type: "RESSOURCE" | "COMPETENCE";
  matiere: number;
}) => {
  const res = await api.post(
    "/tenant/composantes/",
    data
  );
  return res.data.results ?? res.data;
};

export const deleteMatiere = async (id: number) => {
  await api.delete(`/tenant/matieres/${id}/`);
};
