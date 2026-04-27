// src/api/enseignant.ts

import api from "./axios";

/* =========================
   TYPES
========================= */

export interface Classe {
  id: number;
  nom: string;
  annee_libelle: string;
  niveau: string;
  niveau_systeme: string;
  effectif_prevu: number;
}

export interface Matiere {
  id: number;
  nom: string;
}

export interface Eleve {
  id: number;
  nom_complet: string;
  matricule: string;
  nom: string;
  prenom: string;
  sexe: "M" | "F";
}

export interface Trimestre {
  id: number;
  numero: 1 | 2 | 3;
}

export interface ComposanteNote {
  composante_id: number;
  composante_nom: string;
  matiere_nom: string;
  nom_complet: string;
  type: "RESSOURCE" | "COMPETENCE";
  valeur: number | null;
  valeur_max: number;
}

/* =========================
   CLASSES / MATIÈRES ENSEIGNANT
========================= */

export const getClassesEnseignant = async (): Promise<Classe[]> => {
  const res = await api.get("/enseignant/classes/");
  return res.data.results ?? res.data;
};

export const getMatieresEnseignant = async (
  classeId: number
): Promise<Matiere[]> => {
  const res = await api.get(`/enseignant/matieres/?classe=${classeId}`);
  return res.data.results ?? res.data;
};

/* =========================
   ÉLÈVES
========================= */

export const getElevesByClasse = async (
  classeId: number
): Promise<Eleve[]> => {
  const res = await api.get(`/eleves/?classe=${classeId}`);
  return res.data.results ?? res.data;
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

  // ✅ IMPORTANT
  notes: ComposanteNote[];
  note_directe: NoteDirecte[];
}

export const getTrimestres = async (): Promise<Trimestre[]> => {
  const res = await api.get("/trimestres/");
  return res.data.results ?? res.data;
};

export const getNotesEleve = async (
  eleveId: number,
  trimestreId: number
): Promise<NotesEleveResponse> => {
  const res = await api.get(
    `/enseignant/notes/eleves/${eleveId}/notes/`,
    { params: { trimestre: trimestreId } }
  );
  return res.data.results ?? res.data;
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
  return res.data.results ?? res.data;
};

export interface EleveEnseignant {
  id: number;
  matricule: string;
  nom: string;
  prenom: string;
}

export const getEleve = (id: number) =>
  api.get(`/eleves/${id}/`).then(res => res.data);

/* =========================
   DASHBOARD ENSEIGNANT
========================= */

export interface DashboardEnseignant {
  total_eleves: number;
  moyenne_classe: number;
  taux_reussite: number;

  repartition: {
    garcons: number;
    filles: number;
  };

  top5: {
    id: number;
    nom: string;
    moyenne: number;
  }[];

  en_difficulte: {
    id: number;
    nom: string;
    moyenne: number;
  }[];

  evolution: {
    date_saisie: string;
    moy: number;
  }[];

  messages: {
    id: number;
    titre: string;
    contenu: string;
    type: "DIRECTION" | "PARENT";
  }[];
}

export const getDashboardEnseignant = async (): Promise<DashboardEnseignant> => {
  const res = await api.get("/enseignant/dashboard/");
  return res.data;
};