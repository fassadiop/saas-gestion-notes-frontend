import api from "./axios";

export interface Bulletin {
  id: number;
  statut: "BROUILLON" | "VALIDE_ENSEIGNANT" | "PUBLIE";
}

export const validerBulletinEnseignant = async (bulletinId: number) => {
  const res = await api.post(
    `/enseignant/bulletins/${bulletinId}/valider_enseignant/`
  );
  return res.data.results ?? res.data;
};

export const exporterBulletinPdf = async (bulletinId: number) => {
  const res = await api.get(
    `/enseignant/bulletins/${bulletinId}/pdf/`,
    { responseType: "blob" }
  );
  return res.data.results ?? res.data;
};
