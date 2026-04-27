import { useEffect, useState } from "react";
import { getDocuments } from "../services/document.service";
import DocumentTable from "../components/DocumentTable";

export default function DirecteurDocumentsPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await getDocuments();

      // ✅ sécurisation pagination DRF
      const results = res.data?.results || res.data || [];

      setData(Array.isArray(results) ? results : []);
    } catch (error) {
      console.error("Erreur chargement documents", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">
        Documents des élèves
      </h2>

      {loading ? (
        <div>Chargement...</div>
      ) : (
        <DocumentTable
          data={data}
          isDirecteur={true}
          refresh={fetchData}
        />
      )}
    </div>
  );
}