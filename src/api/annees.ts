import api from "./axios";

export interface AnneeScolaire {
  id: number;
  libelle: string;      // "2025-2026"
  date_debut: string;   // ISO
  date_fin: string;     // ISO
  actif: boolean;
}

export function getAnnees() {
  return api.get("/annees/").then(r => r.data.results);
}

export const getAnneeActive = async () => {
  const res = await api.get("/annees/active/");
  return res.data;
};

export const createAnnee = async (data: {
  libelle: string;
  date_debut: string;
  date_fin: string;
  actif: boolean;
}) => {
  const res = await api.post("/annees/", data);
  return res.data.results ?? res.data;
};

export const setActiveAnnee = async (id: number) => {
  const res = await api.post(`/annees/${id}/activer/`);
  return res.data.results ?? res.data;
};

export const setInactiveAnnee = async (id: number) => {
  const res = await api.post(`/annees/${id}/desactiver/`);
  return res.data.results ?? res.data;
};
