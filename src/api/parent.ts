import api from "./axios";

export interface Parent {
  id: number;
  user: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    username: string; // téléphone
  };
  eleves: number[];
}

export interface NoteParent {
  libelle: string;
  type: "MATIERE" | "COMPOSANTE";
  valeur: number;
}

export interface BulletinParent {
  id: number;
  eleve_nom: string;
  classe: string;
  trimestre: string;
  moyenne_sur_10: number;
  rang: number;
  date_generation: string;
  notes: NoteParent[];
}

export const createParent = async (data: {
  prenom: string;
  nom: string;
  email: string;
  telephone?: string;
  eleves?: number[];
}) => {
  const res = await api.post(
    "/directeur/parents/",
    data
  );
  return res.data;
};

export function getParents(): Promise<Parent[]> {
  return api.get("/directeur/parents/").then(r => r.data);
}

export function updateParent(id: number, data: any) {
  return api.put(`/directeur/parents/${id}/`, data);
}

export function deleteParent(id: number) {
  return api.delete(`/directeur/parents/${id}/`);
}

export const getParentBulletins = async (): Promise<BulletinParent[]> => {
  const res = await api.get("/parent/bulletins/");
  return res.data;
};

export const downloadBulletinPdf = async (id: number) => {
  const res = await api.get(`/parent/bulletins/${id}/pdf/`, {
    responseType: "blob",
  });
  return res.data;
};

export async function resetParentPassword(parentId: number) {
  const res = await api.post(
    `/directeur/parents/${parentId}/reset-password/`
  );
  return res.data as {
    message: string;
    temporary_password: string;
  };
}