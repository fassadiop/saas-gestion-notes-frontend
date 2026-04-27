import api from "../../../api/axios";
import axios from "../../../api/axios";

export const getDocuments = (params?: any) => {
  return axios.get("/documents-eleves/", { params });
};

export const uploadDocument = (data: FormData) => {
  return axios.post("/documents-eleves/", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const downloadDocument = async (id: number, filename: string) => {
  const response = await axios.get(
    `/documents-eleves/${id}/download/`,
    { responseType: "blob" }
  );

  const contentType = response.headers["content-type"];

  const blob = new Blob([response.data], { type: contentType });

  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = filename; // 🔥 IMPORTANT
  a.click();

  URL.revokeObjectURL(url);
};

export const previewDocument = async (id: number) => {
  const res = await api.get(
    `/documents-eleves/${id}/download/?preview=true`,
    { responseType: "blob" }
  );

  const contentType = res.headers["content-type"];

  const blob = new Blob([res.data], { type: contentType });

  return URL.createObjectURL(blob);
};

export const validerDocument = (id: number) => {
  return axios.post(`/documents-eleves/${id}/valider/`);
};

export const rejeterDocument = (id: number) => {
  return axios.post(`/documents-eleves/${id}/rejeter/`);
};