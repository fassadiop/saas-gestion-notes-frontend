import api from "../api/axios";

export interface Bareme {
  id: number;
  classe: number;
  annee: number;
  composante: number;
  valeur_max: number;
  matiere_nom: string;
  composante_nom: string;
}

export const getBaremes = async (
  classeId: number,
  anneeId: number
): Promise<Bareme[]> => {
  const res = await api.get<Bareme[]>("/tenant/baremes/", {
    params: { classe: classeId, annee: anneeId },
  });
  return res.data;
};

export const createBareme = (data: {
  classe: number;
  annee: number;
  composante: number;
  valeur_max: number;
}) => api.post("/tenant/baremes/", data);
