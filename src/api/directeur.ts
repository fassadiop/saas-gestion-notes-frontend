// // api/directeur.ts

// import api from "./axios";

// // 🔧 types
// export interface GetBulletinsParams {
//   page?: number;
//   page_size?: number;
//   search?: string;
//   ordering?: string;
//   statut?: string;
// }

// // 🔧 réponse paginée DRF
// export interface PaginatedResponse<T> {
//   count: number;
//   results: T[];
// }

// // 🔧 fonction corrigée
// export function getBulletins(
//   params?: GetBulletinsParams
// ): Promise<PaginatedResponse<Bulletin>> {

//   const query = new URLSearchParams();

//   if (params) {
//     if (params.page) query.append("page", String(params.page));
//     if (params.page_size) query.append("page_size", String(params.page_size));
//     if (params.search) query.append("search", params.search);
//     if (params.ordering) query.append("ordering", params.ordering);
//     if (params.statut) query.append("statut", params.statut);
//   }

//   const url = `/bulletins/?${query.toString()}`;

//   return api.get(url).then(r => r.data);
// }

// export function validerDirecteur(id: number) {
//   return api.post(`/bulletins/${id}/valider_directeur/`);
// }

// export function publierBulletin(id: number) {
//   return api.post(`/bulletins/${id}/publier/`);
// }

// export async function telechargerPdf(id: number) {
//   const response = await api.get(
//     `/bulletins/${id}/pdf/`,
//     {
//       responseType: "blob",
//     }
//   );

//   const blob = new Blob([response.data], {
//     type: "application/pdf",
//   });

//   const url = window.URL.createObjectURL(blob);
//   window.open(url);

//   // optionnel : nettoyage mémoire
//   setTimeout(() => {
//     window.URL.revokeObjectURL(url);
//   }, 1000);
// }

// export interface Bulletin {
//   id: number;
//   eleve: number;          // ID élève
//   trimestre: number;      // numéro trimestre
//   moyenne_sur_10: number | null;
//   rang: number | null;
//   statut: "BROUILLON" | "VALIDE_ENSEIGNANT" | "VALIDE_DIRECTEUR" | "PUBLIE";
// }

// export const validerBulletins = (ids: number[], decision?: any) =>
//   api.post("/bulletins/valider-masse/", {
//     ids,
//     decision,
//   });

// export function publierBulletins(ids: number[]) {
//   return api.post("/bulletins/publier-masse/", { ids });
// }


// api/directeur.ts
import api from "./axios";

// ================= TYPES =================

export interface GetBulletinsParams {
  page?: number;
  page_size?: number;
  search?: string;
  ordering?: string;
  statut?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  results: T[];
}

export interface Bulletin {
  id: number;
  eleve: number;
  trimestre: number;
  trimestre_numero: number;
  moyenne_sur_10: number | null;
  rang: number | null;
  statut:
    | "BROUILLON"
    | "VALIDE_ENSEIGNANT"
    | "VALIDE_DIRECTEUR"
    | "PUBLIE";
}

// 🔥 décision conseil
export interface DecisionConseilPayload {
  decision: string;     // ADMIS / REDOUBLE / etc
  mention?: string;
  commentaire?: string;
}

// ================= GET =================

export function getBulletins(
  params?: GetBulletinsParams
): Promise<PaginatedResponse<Bulletin>> {
  const query = new URLSearchParams();

  if (params) {
    if (params.page) query.append("page", String(params.page));
    if (params.page_size) query.append("page_size", String(params.page_size));
    if (params.search) query.append("search", params.search);
    if (params.ordering) query.append("ordering", params.ordering);
    if (params.statut) query.append("statut", params.statut);
  }

  const url = `/bulletins/?${query.toString()}`;
  return api.get(url).then((r) => r.data);
}

// ================= ACTIONS UNITAIRES =================

export function validerDirecteur(id: number) {
  return api.post(`/bulletins/${id}/valider_directeur/`);
}

export function publierBulletin(id: number) {
  return api.post(`/bulletins/${id}/publier/`);
}

// ================= PDF =================

export async function telechargerPdf(id: number) {
  const response = await api.get(`/bulletins/${id}/pdf/`, {
    responseType: "blob",
  });

  const blob = new Blob([response.data], {
    type: "application/pdf",
  });

  const url = window.URL.createObjectURL(blob);
  window.open(url);

  setTimeout(() => {
    window.URL.revokeObjectURL(url);
  }, 1000);
}

// ================= VALIDATION MASSE =================

// 🔥 T1 / T2 uniquement
export function validerBulletins(ids: number[]) {
  return api.post("/bulletins/valider-masse/", {
    ids,
  });
}

// 🔥 T3 (conseil obligatoire)
export function validerBulletinsConseil(
  ids: number[],
  decision: DecisionConseilPayload
) {
  return api.post("/bulletins/valider-masse-conseil/", {
    ids,
    decision,
  });
}

// ================= PUBLICATION MASSE =================

export function publierBulletins(ids: number[]) {
  return api.post("/bulletins/publier-masse/", { ids });
}