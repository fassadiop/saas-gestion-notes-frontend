import api from "../api/axios";

export interface Bulletin {
  id: number;
  eleve_nom: string;
  trimestre_label: string;
  moyenne_sur_10: number;
  rang: number;
  statut: string;
}

export const getBulletins = async (): Promise<Bulletin[]> => {
  const res = await api.get<Bulletin[]>("/bulletins/");
  return res.data;
};

export const validerEnseignant = (id: number) =>
  api.post(`/bulletins/${id}/valider-enseignant/`);

export const validerDirecteur = (id: number) =>
  api.post(`/bulletins/${id}/valider-directeur/`);

export const exportBulletinPdf = (id: number) =>
  window.open(`/api/bulletins/${id}/pdf/`, "_blank");
