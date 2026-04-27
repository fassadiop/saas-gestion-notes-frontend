import api from "./axios";

export const getClasses = async () => {
  const res = await api.get("/classes/");
  return res.data.results ?? res.data;
};


export const getAnneeActive = async () => {
  const res = await api.get("/annees/active/");
  return res.data;
};