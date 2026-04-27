// src/api/trimestre.ts

import api from "./axios";

export const getTrimestres = async () => {
  const res = await api.get("/trimestres/");
  return res.data;
};

export const createTrimestre = (data: any) =>
  api.post("/trimestres/", data);

export const updateTrimestre = (id: number, data: any) =>
  api.put(`/trimestres/${id}/`, data);

export const deleteTrimestre = (id: number) =>
  api.delete(`/trimestres/${id}/`);

export const activerTrimestre = (id: number) =>
  api.post(`/trimestres/${id}/activer/`);

export const cloturerTrimestre = (id: number) =>
  api.post(`/trimestres/${id}/cloturer/`);