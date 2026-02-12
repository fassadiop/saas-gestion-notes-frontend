import api from "../api/axios";

export interface Matiere {
  id: number;
  nom: string;
  ordre_affichage: number;
  actif: boolean;
}

export const getMatieres = async (): Promise<Matiere[]> => {
  const res = await api.get<Matiere[]>("/tenant/matieres/");
  return res.data;
};
