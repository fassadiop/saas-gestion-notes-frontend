import api from "../../../api/axios";

export const fetchDashboardAcademie = async () => {
  const res = await api.get("/dashboard/academie/");
  return res.data;
};