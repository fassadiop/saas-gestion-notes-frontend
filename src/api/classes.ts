import api from "./axios";

export interface Classe {
  id: number;
  nom: string;            // ex: "CP A"
  niveau: string;         // ex: "CP"
  effectif_prevu: number;
  annee: number;          // id année scolaire
}

export const getClasses = async (anneeId?: number) => {
  const params = anneeId ? { annee: anneeId } : {};
  const res = await api.get<Classe[]>("/classes/", { params });
  return res.data;
};

export const createClasse = async (data: {
  nom: string;
  niveau: string;
  effectif_prevu: number;
  annee: number;
}) => {
  const res = await api.post("/classes/", data);
  return res.data;
};
