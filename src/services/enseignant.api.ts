import api from "../api/axios";

/* ---------- Trimestres ---------- */
export interface Trimestre {
  id: number;
  numero: number;
}

export const getTrimestres = async (): Promise<Trimestre[]> => {
  const res = await api.get<Trimestre[]>(
    "/enseignant/trimestres/"
  );
  return res.data;
};

/* ---------- Composantes barémées ---------- */
export interface Composante {
  id: number;
  nom: string;
  bareme_max: number;
  type: "RESSOURCE" | "COMPETENCE";
}

export const getComposantesBarmees = async (
  classeId: number,
  matiereId: number
): Promise<Composante[]> => {
  const res = await api.get<Composante[]>(
    "/enseignant/composantes/",
    {
      params: { classe: classeId, matiere: matiereId },
    }
  );
  return res.data;
};

/* ---------- Notes ---------- */
export interface Note {
  id?: number;
  eleve: number;
  composante: number;
  trimestre: number;
  valeur: number;
}

export const saveNote = (data: Note) =>
  api.post("/enseignant/notes/", data);
