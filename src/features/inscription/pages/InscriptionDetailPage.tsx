// src/features/inscription/pages/InscriptionDetailPage.tsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../../api/axios";

export default function InscriptionDetailPage() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);

  const fetchData = async () => {
    const res = await api.get(`/inscriptions/${id}/`);
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  if (!data) return <div>Chargement...</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Détail Inscription</h1>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Élève</h2>
        <p>{data.eleve_prenom} {data.eleve_nom}</p>
        <p>Sexe : {data.sexe}</p>
        <p>Date naissance : {data.date_naissance}</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Classe</h2>
        <p>{data.classe_nom}</p>
        <p>Année : {data.annee}</p>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold mb-2">Parent</h2>
        <p>{data.parent_nom} {data.parent_prenom}</p>
        <p>Téléphone : {data.parent_telephone}</p>
        <p>Email : {data.parent_email || "-"}</p>
      </div>
    </div>
  );
}