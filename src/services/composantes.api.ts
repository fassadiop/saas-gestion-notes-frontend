import api from "../api/axios";

export interface Composante {
  id: number;
  nom: string;
  type: "RESSOURCE" | "COMPETENCE";
  matiere: number;
}

export const getComposantes = async (
  matiereId: number
): Promise<Composante[]> => {
  const res = await api.get<Composante[]>(
    "/tenant/composantes/",
    {
      params: { matiere: matiereId },
    }
  );
  return res.data;
};
