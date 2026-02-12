import api from "../api/axios";

export interface EleveNoteRow {
  eleve_id: number;
  eleve_nom: string;
  composante_id: number;
  composante_nom: string;
  valeur: number | null;
  bareme_max: number;
  note_id?: number;
}

export const getNotesSaisie = async (
  classeId: number,
  trimestreId: number
): Promise<EleveNoteRow[]> => {
  const res = await api.get(
    `/enseignant/notes/?classe=${classeId}&trimestre=${trimestreId}`
  );
  return res.data;
};

export const saveNote = async (data: {
  eleve: number;
  composante: number;
  trimestre: number;
  valeur: number;
}) => {
  return api.post("/notes/", data);
};
