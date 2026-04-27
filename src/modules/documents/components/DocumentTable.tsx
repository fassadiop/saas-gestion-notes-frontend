import DocumentPreviewModal from "./DocumentPreviewModal";

import { useState, useMemo } from "react";
import {
  downloadDocument,
  validerDocument,
  rejeterDocument,
  previewDocument,
} from "../services/document.service";

export default function DocumentTable({
  data = [],
  isDirecteur,
  refresh,
}: any) {
  const [previewExtension, setPreviewExtension] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewType, setPreviewType] = useState("");
  const [search, setSearch] = useState("");
  const [statutFilter, setStatutFilter] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  if (!Array.isArray(data)) {
    return <div>Aucune donnée disponible</div>;
  }

  const handleValider = async (id: number) => {
    await validerDocument(id);
    refresh();
  };

  const handleRejeter = async (id: number) => {
    await rejeterDocument(id);
    refresh();
  };

  const handlePreview = async (doc: any) => {
    try {
        const url = await previewDocument(doc.id);

        setPreviewUrl(url);

        // ✅ fallback robuste
        const ext = (doc.extension || "").toLowerCase();
        const type = doc.content_type || "";

        let detectedType = "";

        if (type) {
        detectedType = type;
        } else if (["jpg", "jpeg", "png", "webp"].includes(ext)) {
        detectedType = "image";
        } else if (ext === "pdf") {
        detectedType = "application/pdf";
        }

        setPreviewType(detectedType);
        setPreviewExtension(ext);

    } catch (error) {
        console.error("Erreur preview", error);
    }
    };

  const formatDate = (date: string) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString();
  };

  // 🔥 FILTRAGE + RECHERCHE
  const filteredData = useMemo(() => {
    return data.filter((doc: any) => {
      const matchSearch =
        doc.titre?.toLowerCase().includes(search.toLowerCase()) ||
        doc.eleve_nom?.toLowerCase().includes(search.toLowerCase());

      const matchStatut = statutFilter
        ? doc.statut === statutFilter
        : true;

      return matchSearch && matchStatut;
    });
  }, [data, search, statutFilter]);

  // 🔥 PAGINATION
  const totalPages = Math.ceil(filteredData.length / pageSize);

  const paginatedData = filteredData.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div className="space-y-4">

      {/* 🔍 FILTRES */}
      <div className="flex flex-wrap gap-3 items-center justify-between">

        <input
          type="text"
          placeholder="🔍 Rechercher élève ou document..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-3 py-2 rounded-lg w-full md:w-64"
        />

        <select
          value={statutFilter}
          onChange={(e) => setStatutFilter(e.target.value)}
          className="border px-3 py-2 rounded-lg"
        >
          <option value="">Tous statuts</option>
          <option value="EN_ATTENTE">En attente</option>
          <option value="VALIDE">Validé</option>
          <option value="REJETE">Rejeté</option>
        </select>

      </div>

      {/* 📊 TABLE */}
      <div className="overflow-x-auto bg-white rounded-xl shadow border">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Titre</th>
              <th className="px-4 py-3 text-left">Type</th>
              <th className="px-4 py-3 text-left">Élève</th>
              <th className="px-4 py-3 text-left">Statut</th>
              <th className="px-4 py-3 text-left">Date</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-500">
                  Aucun document trouvé
                </td>
              </tr>
            ) : (
              paginatedData.map((doc: any) => (
                <tr
                  key={doc.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-3">{doc.titre || "-"}</td>
                  <td className="px-4 py-3">{doc.type_document}</td>
                  <td className="px-4 py-3 font-medium">
                    {doc.eleve_nom}
                  </td>

                  <td className="px-4 py-3">
                    <span className={`badge ${doc.statut}`}>
                      {doc.statut}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    {formatDate(doc.date_upload)}
                  </td>

                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                        onClick={() => handlePreview(doc)}
                        className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
                    >
                        👁️
                    </button>

                    <button
                      onClick={() => downloadDocument(doc.id, doc.nom_original || "document")}
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                      Télécharger
                    </button>

                    {isDirecteur && doc.statut === "EN_ATTENTE" && (
                      <>
                        <button
                          onClick={() => handleValider(doc.id)}
                          className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                        >
                          ✔
                        </button>

                        <button
                          onClick={() => handleRejeter(doc.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          ✖
                        </button>
                      </>
                    )}

                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 📄 PAGINATION */}
      <div className="flex justify-between items-center text-sm">

        <span className="text-gray-500">
          {filteredData.length} résultats
        </span>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            ←
          </button>

          <span className="px-2">
            {page} / {totalPages || 1}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            →
          </button>
        </div>

      </div>
      {previewUrl && (
        <DocumentPreviewModal
            url={previewUrl}
            type={previewType}
            extension={previewExtension}
            onClose={() => setPreviewUrl(null)}
        />
      )}

    </div>
  );
}