import api from "./axios";

/* =========================
   TYPES
========================= */

export interface Classe {
  id: number;
  nom: string;
}

export interface Matiere {
  id: number;
  nom: string;
}

export interface Eleve {
  id: number;
  nom_complet: string;
}

export interface Trimestre {
  id: number;
  numero: 1 | 2 | 3;
}

export interface ComposanteNote {
  composante_id: number;
  composante_nom: string;
  matiere_nom: string;
  type: "RESSOURCE" | "COMPETENCE";
  valeur: number | null;
  valeur_max: number;
}

/* =========================
   CLASSES / MATIÈRES ENSEIGNANT
========================= */

export const getClassesEnseignant = async (): Promise<Classe[]> => {
  const res = await api.get("/enseignant/classes/");
  return res.data;
};

export const getMatieresEnseignant = async (
  classeId: number
): Promise<Matiere[]> => {
  const res = await api.get(
    `/enseignant/matieres/?classe=${classeId}`
  );
  return res.data;
};

/* =========================
   ÉLÈVES
========================= */

export const getElevesByClasse = async (
  classeId: number
): Promise<Eleve[]> => {
  const res = await api.get(`/eleves/?classe=${classeId}`);
  return res.data;
};

/* =========================
   NOTES
========================= */
export interface NoteDirecte {
  matiere_id: number;
  matiere_nom: string;
  valeur: number | null;
  valeur_max: number;
}

export interface NotesEleveResponse {
  bulletin_id: number;
  statut: "BROUILLON" | "VALIDE_ENSEIGNANT" | "PUBLIE";
  notes: ComposanteNote[];
  note_directe: NoteDirecte | null;
}

export const getTrimestres = async (): Promise<Trimestre[]> => {
  const res = await api.get("/enseignant/trimestres/");
  return res.data;
};

export const getNotesEleve = async (
  eleveId: number,
  trimestreId: number
): Promise<NotesEleveResponse> => {
  const res = await api.get(
    `/enseignant/notes/eleves/${eleveId}/notes/`,
    { params: { trimestre: trimestreId } }
  );
  return res.data;
};

type SaveNoteParComposante = {
  eleve: number;
  composante: number;
  trimestre: number;
  valeur: number;
};

type SaveNoteDirecte = {
  eleve: number;
  matiere: number;
  trimestre: number;
  valeur: number;
};

export type SaveNotePayload =
  | SaveNoteParComposante
  | SaveNoteDirecte;

export const saveNote = async (
  data: SaveNotePayload
) => {
  return api.post("/enseignant/notes/save_note/", data);
};

export const getBulletinEleve = async (
  eleveId: number,
  trimestreId: number
) => {
  const res = await api.get(
    `/enseignant/bulletins/${eleveId}/`,
    { params: { trimestre: trimestreId } }
  );
  return res.data;
};
