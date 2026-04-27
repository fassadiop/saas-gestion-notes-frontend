// src/pages/admin/ParametresEcole.tsx

import { useEffect, useState } from "react";
import api from "../../api/axios";
import {
  getAppreciations,
  createAppreciation,
  deleteAppreciation,
} from "../../api/appreciations";
import { APPRECIATION_OPTIONS } from "../../constants/appreciations";

export default function ParametresEcole() {
  const [current, setCurrent] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [appreciations, setAppreciations] = useState<any[]>([]);
  const [newApp, setNewApp] = useState({
    libelle: "",
    moyenne_min: "",
    moyenne_max: "",
  });

  // 🔥 Charger signature actuelle
  const loadSignature = async () => {
    const res = await api.get("/tenants/signature/");
    setCurrent(res.data.signature_url);
  };

  const loadAppreciations = async () => {
    const data = await getAppreciations();
    setAppreciations(data);
  };

  const handleCreateAppreciation = async () => {
    await createAppreciation({
      ...newApp,
      moyenne_min: Number(newApp.moyenne_min),
      moyenne_max: Number(newApp.moyenne_max),
    });

    setNewApp({ libelle: "", moyenne_min: "", moyenne_max: "" });
    loadAppreciations();
  };

  const handleDeleteAppreciation = async (id: number) => {
    if (!confirm("Supprimer cette appréciation ?")) return;
    await deleteAppreciation(id);
    loadAppreciations();
  };

  useEffect(() => {
    loadSignature();
    loadAppreciations(); // 🔥 AJOUT
  }, []);

  useEffect(() => {
    loadSignature();
  }, []);

  // 🔥 Sélection fichier
  const handleFile = (f: File) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  // 🔥 Upload
  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("signature", file);

    setLoading(true);

    try {
      await api.post("/tenants/upload_signature/", formData);
      await loadSignature();
      setPreview(null);
      setFile(null);
      alert("Signature mise à jour");
    } catch {
      alert("Erreur upload");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 Delete
  const handleDelete = async () => {
    if (!confirm("Supprimer la signature ?")) return;

    await api.delete("/tenants/delete_signature/");
    setCurrent(null);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">

      <h1 className="text-2xl font-bold">
        Paramètres de l’établissement
      </h1>

      {/* ================= SIGNATURE ================= */}
      <div className="bg-white p-6 rounded-2xl border shadow space-y-5">

        <h2 className="font-semibold text-lg">
          Signature du Directeur
        </h2>

        {/* SIGNATURE ACTUELLE */}
        <div>
          <p className="text-sm text-gray-500 mb-2">
            Signature actuelle
          </p>

          {current ? (
            <img
              src={current}
              className="h-24 border p-2 rounded bg-gray-50"
            />
          ) : (
            <p className="text-gray-400">
              Aucune signature enregistrée
            </p>
          )}
        </div>

        {/* PREVIEW */}
        {preview && (
          <div>
            <p className="text-sm text-blue-500 mb-2">
              Nouvelle signature
            </p>
            <img
              src={preview}
              className="h-24 border p-2 rounded bg-blue-50"
            />
          </div>
        )}

        {/* INPUT */}
        <input
          type="file"
          accept="image/png, image/jpeg"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />

        {/* ACTIONS */}
        <div className="flex gap-3">

          <button
            onClick={handleUpload}
            disabled={!file || loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
          >
            {loading ? "Upload..." : "Enregistrer"}
          </button>

          {current && (
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-500 text-white rounded-lg"
            >
              Supprimer
            </button>
          )}

        </div>

      </div>

      <div className="bg-white p-6 rounded-2xl border shadow space-y-5">

        <h2 className="font-semibold text-lg">
          Appréciations
        </h2>

        {/* LISTE */}
        <div className="space-y-2">
          {appreciations.map((a) => (
            <div key={a.id} className="flex justify-between border p-2 rounded">
              <span>
                {a.libelle} ({a.moyenne_min} - {a.moyenne_max})
              </span>

              <button
                onClick={() => handleDeleteAppreciation(a.id)}
                className="text-red-500"
              >
                Supprimer
              </button>
            </div>
          ))}
        </div>

        {/* CREATE */}
        <div className="grid grid-cols-3 gap-2">
          <select
            value={newApp.libelle}
            onChange={(e) =>
              setNewApp({ ...newApp, libelle: e.target.value })
            }
            className="input"
          >
            <option value="">Choisir</option>

            {APPRECIATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          <input
            placeholder="Min"
            type="number"
            value={newApp.moyenne_min}
            onChange={(e) =>
              setNewApp({ ...newApp, moyenne_min: e.target.value })
            }
            className="input"
          />

          <input
            placeholder="Max"
            type="number"
            value={newApp.moyenne_max}
            onChange={(e) =>
              setNewApp({ ...newApp, moyenne_max: e.target.value })
            }
            className="input"
          />
        </div>

        <button
          onClick={handleCreateAppreciation}
          className="px-4 py-2 bg-green-600 text-white rounded-lg"
        >
          Ajouter
        </button>

      </div>

    </div>
  );
}