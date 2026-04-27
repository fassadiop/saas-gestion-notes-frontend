import api from "./axios";

export interface EleveOption {
  id: number;
  nom: string;
  prenom: string;
  classe: string;
}

export interface Eleve {
  id: number;
  matricule: string;
  nom: string;
  prenom: string;
  date_naissance: string;
  sexe: "M" | "F";
  classe: number;
  actif?: boolean;
}

/* ---------------- GET ---------------- */

export const getEleves = async (classeId: number): Promise<Eleve[]> => {
  const res = await api.get("/eleves/", {
    params: {
      classe: classeId,
      actif: true,
    },
  });

  return res.data.results ?? res.data;
};

/* ---------------- CREATE ---------------- */

export const createEleve = async (data: Omit<Eleve, "id">): Promise<Eleve> => {
  const res = await api.post("/eleves/", data);
  return res.data;
};

/* ---------------- UPDATE ---------------- */

export const updateEleve = async (
  id: number,
  data: Omit<Eleve, "id">
): Promise<Eleve> => {
  const res = await api.put(`/eleves/${id}/`, data);
  return res.data;
};

/* ---------------- DELETE (SOFT) ---------------- */

export const deleteEleve = async (id: number): Promise<void> => {
  await api.patch(`/eleves/${id}/`, {
    actif: false,
  });
};