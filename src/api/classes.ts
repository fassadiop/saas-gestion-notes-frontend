import api from "./axios";

export interface Classe {
  id: number;
  nom: string;            // ex: "CP A"
  niveau: string;         // ex: "CP"
  effectif_prevu: number;
  annee: number;          // id année scolaire
}

export function getClasses(anneeId: number) {
  return api.get(`/classes/?annee=${anneeId}`).then(r => r.data.results);
}

export const createClasse = async (data: {
  nom: string;
  niveau: string;
  effectif_prevu: number;
  annee: number;
}) => {
  const res = await api.post("/classes/", data);
  return res.data.results ?? res.data;
};

export const updateClasse = (id: number, data: any) =>
  api.put(`/classes/${id}/`, data).then(res => res.data);

export const deleteClasse = (id: number) =>
  api.patch(`/classes/${id}/`, { actif: false });