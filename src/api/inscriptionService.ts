// src/api/inscriptionService.ts

import api from "./axios";

export const createInscription = (data: any) => {
  return api.post("/inscriptions/", data);
};

export const getInscriptions = (params?: any) => {
  return api.get("/inscriptions/", { params });
};