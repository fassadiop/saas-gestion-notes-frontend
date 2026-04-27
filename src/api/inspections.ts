// src/api/inspections.ts

import api from "./axios";

export interface Inspection {
  id: number;
  nom: string;
  code: string;
  departement: string;
  academie: number;
  academie_nom?: string;
}

export const getInspections = async (academieId?: number) => {
  const res = await api.get("/inspections/", {
    params: academieId ? { academie: academieId } : {},
  });

  return res.data.results ?? res.data;
};

export const createInspection = async (
  data: Partial<Inspection>
) => {
  const res = await api.post("/inspections/", data);
  return res.data;
};

export const updateInspection = async (
  id: number,
  data: Partial<Inspection>
) => {
  const res = await api.put(`/inspections/${id}/`, data);
  return res.data;
};

export const deleteInspection = async (id: number) => {
  return api.delete(`/inspections/${id}/`);
};