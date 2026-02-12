import api from "../api/axios";

export interface AnneeScolaire {
  id: number;
  libelle: string;
  date_debut: string;
  date_fin: string;
  actif: boolean;
}

export const getAnnees = async (): Promise<AnneeScolaire[]> => {
  const res = await api.get<AnneeScolaire[]>("/annees/");
  return res.data;
};

export const createAnnee = (data: Partial<AnneeScolaire>) =>
  api.post("/annees/", data);

export const updateAnnee = (
  id: number,
  data: Partial<AnneeScolaire>
) => api.put(`/annees/${id}/`, data);

export const activerAnnee = (id: number) =>
  api.post(`/annees/${id}/activer/`);

export const desactiverAnnee = (id: number) =>
  api.post(`/annees/${id}/desactiver/`);
