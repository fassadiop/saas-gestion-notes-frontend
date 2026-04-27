import { useEffect } from "react";

export default function DocumentPreviewModal({
  url,
  type,
  extension,
  onClose,
}: any) {

  // 🔥 cleanup mémoire (important)
  useEffect(() => {
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [url]);

    const isImage =
        type?.startsWith("image") ||
        ["jpg", "jpeg", "png", "webp"].includes(extension);

    const isPDF =
        type === "application/pdf" ||
        extension === "pdf";

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center">

      {/* CONTAINER */}
      <div className="bg-white w-[95%] h-[95%] rounded-2xl shadow-2xl flex flex-col overflow-hidden">

        {/* HEADER */}
        <div className="flex justify-between items-center px-4 py-3 border-b bg-gray-50">

          <span className="text-sm text-gray-600">
            Aperçu du document
          </span>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black text-lg"
          >
            ✕
          </button>
        </div>

        {/* CONTENT */}
        <div className="flex-1 flex items-center justify-center bg-gray-100">

          {/* IMAGE */}
          {isImage && (
            <img
              src={url}
              alt="preview"
              className="max-h-full max-w-full object-contain"
            />
          )}

          {/* PDF */}
          {isPDF && (
            <iframe
              src={url}
              className="w-full h-full"
              title="preview"
            />
          )}

          {/* FALLBACK */}
          {!isImage && !isPDF && (
            <div className="text-center text-gray-600 space-y-3">
              <p>Impossible d'afficher ce fichier</p>

              <a
                href={url}
                download
                className="inline-block px-4 py-2 bg-blue-600 text-white rounded"
              >
                Télécharger le document
              </a>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}