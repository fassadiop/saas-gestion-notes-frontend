import api from "./axios";

export interface AffectationClasse {
  id: number;
  enseignant: number;
  classe: number;
  classe_nom: string;
}

export const getAffectations = (enseignantId: number) =>
  api.get<AffectationClasse[]>(
    `/affectations-classes/?enseignant=${enseignantId}`
  );

export const addAffectation = (data: {
  enseignant: number;
  classe: number;
}) =>
  api.post("/affectations-classes/", data);

export const deleteAffectation = (id: number) =>
  api.delete(`/affectations-classes/${id}/`);
