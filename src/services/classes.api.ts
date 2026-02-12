import api from "../api/axios";

export interface Classe {
  id: number;
  nom: string;
  niveau: string;
  annee: number;
  annee_libelle: string;
  actif: boolean;
}

export const getClasses = async (): Promise<Classe[]> => {
  const res = await api.get<Classe[]>("/classes/");
  return res.data;
};

export const createClasse = (data: Partial<Classe>) =>
  api.post("/classes/", data);

export const updateClasse = (id: number, data: Partial<Classe>) =>
  api.put(`/classes/${id}/`, data);

export const activerClasse = (id: number) =>
  api.post(`/classes/${id}/activer/`);

export const desactiverClasse = (id: number) =>
  api.post(`/classes/${id}/desactiver/`);
