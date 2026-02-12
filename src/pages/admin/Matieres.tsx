import { useEffect, useState } from "react";
import {
  getMatieres,
  createMatiere,
  getComposantes,
  createComposante,
} from "../../api/matieres";
import type { Matiere, Composante } from "../../api/matieres";

export default function MatieresPage() {
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [selected, setSelected] = useState<Matiere | null>(null);
  const [composantes, setComposantes] = useState<Composante[]>([]);

  const [matiereForm, setMatiereForm] = useState({
    nom: "",
    ordre_affichage: 1,
  });

  const [compForm, setCompForm] = useState({
    nom: "",
    type: "RESSOURCE" as "RESSOURCE" | "COMPETENCE",
  });

  /* =========================
     LOADERS
  ========================= */

  const refreshMatieres = async () => {
    const data = await getMatieres();
    setMatieres(data);
  };

  const loadComposantes = async (m: Matiere) => {
    setSelected(m);
    const data = await getComposantes(m.id);
    setComposantes(data);
  };

  useEffect(() => {
    refreshMatieres();
  }, []);

  /* =========================
     ACTIONS
  ========================= */

  const submitMatiere = async (e: React.FormEvent) => {
    e.preventDefault();
    await createMatiere(matiereForm);
    setMatiereForm({ nom: "", ordre_affichage: 1 });
    refreshMatieres();
  };

  const submitComposante = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;

    // ✅ PAYLOAD EXACT ATTENDU PAR LE BACKEND
    await createComposante({
      nom: compForm.nom,
      type: compForm.type,
      matiere: selected.id,
    });

    setCompForm({ nom: "", type: "RESSOURCE" });
    setComposantes(await getComposantes(selected.id));
  };

  /* =========================
     RENDER
  ========================= */

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">
        Matières & composantes
      </h1>

      <div className="grid grid-cols-2 gap-6">
        {/* ================= MATIÈRES ================= */}
        <div>
          <h2 className="font-semibold mb-2">Matières</h2>

          <form
            onSubmit={submitMatiere}
            className="bg-white p-4 shadow rounded mb-4"
          >
            <div className="grid grid-cols-2 gap-3">
              <input
                className="border p-2 rounded"
                placeholder="Nom"
                value={matiereForm.nom}
                onChange={(e) =>
                  setMatiereForm({
                    ...matiereForm,
                    nom: e.target.value,
                  })
                }
                required
              />

              <input
                type="number"
                className="border p-2 rounded"
                placeholder="Ordre"
                value={matiereForm.ordre_affichage}
                onChange={(e) =>
                  setMatiereForm({
                    ...matiereForm,
                    ordre_affichage: Number(e.target.value),
                  })
                }
                required
              />
            </div>

            <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
              Ajouter matière
            </button>
          </form>

          <ul className="bg-white shadow rounded divide-y">
            {matieres.map((m) => (
              <li
                key={m.id}
                onClick={() => loadComposantes(m)}
                className={`p-3 cursor-pointer hover:bg-gray-100 ${
                  selected?.id === m.id
                    ? "bg-gray-100 font-semibold"
                    : ""
                }`}
              >
                {m.nom}
              </li>
            ))}
          </ul>
        </div>

        {/* ================= COMPOSANTES ================= */}
        <div>
          <h2 className="font-semibold mb-2">Composantes</h2>

          {selected ? (
            <>
              <p className="mb-2 text-sm text-gray-600">
                Matière : <strong>{selected.nom}</strong>
              </p>

              <form
                onSubmit={submitComposante}
                className="bg-white p-4 shadow rounded mb-4"
              >
                <div className="grid grid-cols-2 gap-3">
                  <input
                    className="border p-2 rounded"
                    placeholder="Nom"
                    value={compForm.nom}
                    onChange={(e) =>
                      setCompForm({
                        ...compForm,
                        nom: e.target.value,
                      })
                    }
                    required
                  />

                  <select
                    className="border p-2 rounded"
                    value={compForm.type}
                    onChange={(e) =>
                      setCompForm({
                        ...compForm,
                        type: e.target.value as
                          | "RESSOURCE"
                          | "COMPETENCE",
                      })
                    }
                  >
                    <option value="RESSOURCE">Ressource</option>
                    <option value="COMPETENCE">Compétence</option>
                  </select>
                </div>

                <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded">
                  Ajouter composante
                </button>
              </form>

              <ul className="bg-white shadow rounded divide-y">
                {composantes.map((c) => (
                  <li key={c.id} className="p-3">
                    {c.nom}{" "}
                    <span className="text-xs text-gray-500">
                      ({c.type})
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-gray-500">
              Sélectionnez une matière pour gérer ses composantes.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
