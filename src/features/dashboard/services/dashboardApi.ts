import api from "../../../api/axios";
import type { DashboardIEFResponse } from "../types/dashboard.types";

export const fetchDashboardIEF = async (): Promise<DashboardIEFResponse> => {
  const response = await api.get("/dashboard/ief/");
  return response.data;
};