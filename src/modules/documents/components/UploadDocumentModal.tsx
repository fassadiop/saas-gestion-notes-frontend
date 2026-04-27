import { useState } from "react";
import { uploadDocument } from "../services/document.service";

export default function UploadDocumentModal({
  eleves = [],
  onClose,
  onSuccess,
}: any) {
  const [file, setFile] = useState<File | null>(null);
  const [titre, setTitre] = useState("");
  const [type, setType] = useState("ACTE");
  const [eleveId, setEleveId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!file || !eleveId) {
      return alert("Veuillez remplir tous les champs obligatoires");
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("fichier", file);
      formData.append("titre", titre);
      formData.append("type_document", type);
      formData.append("eleve", eleveId);

      await uploadDocument(formData);

      onSuccess();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'envoi du document");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">

      {/* CARD */}
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 space-y-5 animate-fadeIn">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">
            📁 Ajouter un document
          </h3>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            ×
          </button>
        </div>

        {/* TITRE */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Titre</label>
          <input
            type="text"
            placeholder="Ex: Acte de naissance"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* TYPE */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Type de document</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="ACTE">Acte de naissance</option>
            <option value="CERTIFICAT">Certificat médical</option>
            <option value="PHOTO">Photo identité</option>
            <option value="AUTRE">Autre</option>
          </select>
        </div>

        {/* ELEVE */}
        <div className="space-y-1">
          <label className="text-sm text-gray-600">Élève</label>
          <select
            value={eleveId}
            onChange={(e) => setEleveId(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">-- Choisir un élève --</option>

            {eleves.map((e: any) => (
              <option key={e.id} value={e.id}>
                {e.prenom} {e.nom}
              </option>
            ))}
          </select>
        </div>

        {/* FILE */}
        <div className="space-y-2">
          <label className="text-sm text-gray-600">Fichier</label>

          <div className="border-2 border-dashed rounded-lg p-4 text-center hover:border-blue-400 transition">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="hidden"
              id="fileInput"
            />

            <label htmlFor="fileInput" className="cursor-pointer block">
              {file ? (
                <span className="text-sm text-gray-700">
                  📄 {file.name}
                </span>
              ) : (
                <span className="text-sm text-gray-500">
                  Cliquez pour sélectionner un fichier
                </span>
              )}
            </label>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            Annuler
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className={`px-4 py-2 rounded-lg text-white ${
              loading
                ? "bg-blue-300"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Envoi..." : "Envoyer"}
          </button>
        </div>

      </div>
    </div>
  );
}