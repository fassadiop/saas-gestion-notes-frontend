// api/directeur.ts
import api from "./axios";

export function getBulletins() {
  return api.get("/bulletins/").then(r => r.data);
}

export function validerDirecteur(id: number) {
  return api.post(`/bulletins/${id}/valider_directeur/`);
}

export function publierBulletin(id: number) {
  return api.post(`/bulletins/${id}/publier/`);
}

export async function telechargerPdf(id: number) {
  const response = await api.get(
    `/bulletins/${id}/pdf/`,
    {
      responseType: "blob",
    }
  );

  const blob = new Blob([response.data], {
    type: "application/pdf",
  });

  const url = window.URL.createObjectURL(blob);
  window.open(url);

  // optionnel : nettoyage mémoire
  setTimeout(() => {
    window.URL.revokeObjectURL(url);
  }, 1000);
}

export interface Bulletin {
  id: number;
  eleve: number;          // ID élève
  trimestre: number;      // numéro trimestre
  moyenne_sur_10: number | null;
  rang: number | null;
  statut: "BROUILLON" | "VALIDE_ENSEIGNANT" | "VALIDE_DIRECTEUR" | "PUBLIE";
}