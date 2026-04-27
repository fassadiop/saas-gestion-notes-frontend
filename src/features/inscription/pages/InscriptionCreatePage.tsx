// src/features/inscription/pages/InscriptionCreatePage.tsx

import InscriptionForm from "../components/InscriptionForm";
import { useNavigate } from "react-router-dom";

export default function InscriptionCreatePage() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/directeur/inscriptions");
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Nouvelle inscription</h1>
      <InscriptionForm onSuccess={handleSuccess} />
    </div>
  );
}