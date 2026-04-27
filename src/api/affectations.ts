import api from "./axios";

export interface AffectationClasse {
  id: number;
  enseignant: number;
  classe: number;
  classe_nom: string;
}

/* ---------------- GET ---------------- */

export const getAffectations = async (
  enseignantId: number
): Promise<AffectationClasse[]> => {
  const res = await api.get(
    `/affectations-classes/?enseignant=${enseignantId}`
  );

  return res.data.results ?? res.data;
};

/* ---------------- CREATE ---------------- */

export const addAffectation = async (data: {
  enseignant: number;
  classe: number;
}) => {
  const res = await api.post("/affectations-classes/", data);
  return res.data;
};

/* ---------------- DELETE ---------------- */

export const deleteAffectation = async (id: number) => {
  await api.delete(`/affectations-classes/${id}/`);
};