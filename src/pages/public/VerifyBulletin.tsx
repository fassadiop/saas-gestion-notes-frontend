// src/pages/public/VerifyBulletin.tsx

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

export default function VerifyBulletin() {
  const { token } = useParams();
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    api.get(`/verify/bulletin/${token}/`)
      .then(res => setData(res.data))
      .catch(() => setData({ valide: false }));
  }, []);

  if (!data) return <p>Vérification...</p>;

  if (!data.valide) {
    return <h2>❌ Bulletin invalide</h2>;
  }

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-green-600">
        ✅ Bulletin authentique
      </h2>

      <p>Élève : {data.eleve}</p>
      <p>Classe : {data.classe}</p>
      <p>École : {data.ecole}</p>
      <p>Moyenne : {data.moyenne}</p>
      <p>Rang : {data.rang}</p>
    </div>
  );
}