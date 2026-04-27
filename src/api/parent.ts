import api from "./axios";

export interface ParentDashboard {
  eleve_id: number;
  eleve_nom: string;
  eleve_prenom: string;
  classe: string;

  moyenne_actuelle: number;
  rang: number;
  effectif: number;

  evolution_moyenne: number[];

  matieres: {
    nom: string;
    moyenne: number;
  }[];

  alertes: string[];
  activites: string[];
}

export interface Parent {
  id: number;
  user: {
    id: number;
    first_name: string;
    last_name: string;
    cni: string;
    telephone: string;
    email: string;
    username: string; // téléphone
  };
  eleves:  {
    id: number;
    prenom: string;
    nom: string;
  }[];
}

export interface NoteParent {
  libelle: string;
  type: "MATIERE" | "COMPOSANTE";
  valeur: number;
}

export interface BulletinParent {
  id: number;
  eleve_nom: string;
  eleve_prenom: string;
  eleve_id: number;
  classe: string;
  trimestre: string;
  moyenne_sur_10: number;
  rang: number;
  date_generation: string;
  notes: NoteParent[];
}

export const createParent = async (data: ParentUpdatePayload) => {
  const res = await api.post(
    "/directeur/parents/",
    data
  );
  return res.data.results ?? res.data;
};

export function getParents(): Promise<Parent[]> {
  return api
    .get("/directeur/parents/")
    .then(r => r.data.results ?? r.data);
}

export interface ParentUpdatePayload {
  user: {
    first_name: string;
    last_name: string;
    email: string;
    telephone?: string;
    cni?: string;
  };
  eleves?: number[];
}

export const updateParent = (
  id: number,
  data: ParentUpdatePayload
) => api.patch(`/directeur/parents/${id}/`, data);

export function deleteParent(id: number) {
  return api.delete(`/directeur/parents/${id}/`);
}

export const getParentBulletins = async (): Promise<BulletinParent[]> => {
  const res = await api.get("/parent/bulletins/");
  return res.data.results ?? res.data;
};

export const downloadBulletinPdf = async (id: number) => {
  const response = await api.get(
    `/parent/bulletins/${id}/pdf/`,
    {
      responseType: "blob",
    }
  );
  return response.data;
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

export const getParentDashboard = async (
  eleveId?: number
): Promise<ParentDashboard[]> => {
  const res = await api.get("/parent/dashboard/", {
    params: eleveId ? { eleve_id: eleveId } : {},
  });

  return res.data.results ?? res.data;
};