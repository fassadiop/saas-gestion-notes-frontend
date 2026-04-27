// src/api/appreciations.ts

import api from "./axios";

export const getAppreciations = async () => {
  const res = await api.get("/appreciations/");
  return res.data.results ?? res.data;
};

export const createAppreciation = async (data: any) => {
  const res = await api.post("/appreciations/", data);
  return res.data;
};

export const updateAppreciation = async (id: number, data: any) => {
  const res = await api.put(`/appreciations/${id}/`, data);
  return res.data;
};

export const deleteAppreciation = async (id: number) => {
  await api.delete(`/appreciations/${id}/`);
};