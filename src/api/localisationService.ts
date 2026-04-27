// src/api/localisationService.ts

import api from "./axios";

export const getRegions = () => {
  return api.get("/regions/");
};

export const getDepartements = (regionId: number) => {
  return api.get(`/departements/?region=${regionId}`);
};