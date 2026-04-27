// src/features/inscription/pages/InscriptionEditPage.tsx

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import InscriptionForm from "../components/InscriptionForm";
import api from "../../../api/axios";

export default function InscriptionEditPage() {
  const { id } = useParams();
  const [initialData, setInitialData] = useState<any>(null);

  const fetchData = async () => {
    const res = await api.get(`/inscriptions/${id}/`);
    setInitialData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (!initialData) return <div>Chargement...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Modifier inscription</h1>
      <InscriptionForm initialData={initialData} isEdit />
    </div>
  );
}