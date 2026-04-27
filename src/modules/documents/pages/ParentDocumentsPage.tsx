import { useEffect, useState } from "react";
import { getDocuments } from "../services/document.service";
import { getParentBulletins } from "../../../api/parent";

import DocumentTable from "../components/DocumentTable";
import UploadDocumentModal from "../components/UploadDocumentModal";

export default function ParentDocumentsPage() {
  const [data, setData] = useState<any[]>([]);
  const [eleves, setEleves] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  const fetchData = async () => {
    const res = await getDocuments();
    setData(res.data?.results || []);
  };

  const fetchEleves = async () => {
    const bulletins = await getParentBulletins();

    const uniqueEleves = Array.from(
      new Map(
        bulletins.map((b: any) => [
          b.eleve_id,
          {
            id: b.eleve_id,
            nom: b.eleve_nom,
            prenom: b.eleve_prenom,
          },
        ])
      ).values()
    );

    setEleves(uniqueEleves);
  };

  useEffect(() => {
    fetchData();
    fetchEleves();
  }, []);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2>Mes documents</h2>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Ajouter document
        </button>
      </div>

      <DocumentTable data={data} isDirecteur={false} />

      {showModal && (
        <UploadDocumentModal
          eleves={eleves} // 🔥 injection ici
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            fetchData();
          }}
        />
      )}
    </div>
  );
}