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
  date_naissance: string; // ISO
  sexe: "M" | "F";
  classe: number; // id classe
}

export const getEleves = async (classeId: number) => {
  const res = await api.get<Eleve[]>("/eleves/", {
    params: { classe: classeId },
  });
  return res.data;
};

export const createEleve = async (data: {
  matricule: string;
  nom: string;
  prenom: string;
  date_naissance: string;
  sexe: "M" | "F";
  classe: number;
}) => {
  const res = await api.post("/eleves/", data);
  return res.data;
};
