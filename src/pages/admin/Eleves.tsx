import { useEffect, useState } from "react";
import { getEleves, createEleve } from "../../api/eleves";
import { getClasses } from "../../api/classes";
import type { Eleve } from "../../api/eleves";
import type { Classe } from "../../api/classes";

export default function ElevesPage() {
  const [classes, setClasses] = useState<Classe[]>([]);
  const [classeId, setClasseId] = useState<number | null>(null);
  const [eleves, setEleves] = useState<Eleve[]>([]);

  const [form, setForm] = useState({
    matricule: "",
    nom: "",
    prenom: "",
    date_naissance: "",
    sexe: "M" as "M" | "F",
  });

  const refreshEleves = async (cid: number) => {
    setEleves(await getEleves(cid));
  };

  useEffect(() => {
    // Charger toutes les classes (déjà filtrées par tenant backend)
    getClasses().then(setClasses);
  }, []);

  const handleClasseChange = async (id: number) => {
    setClasseId(id);
    refreshEleves(id);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!classeId) return;

    await createEleve({ ...form, classe: classeId });
    setForm({
      matricule: "",
      nom: "",
      prenom: "",
      date_naissance: "",
      sexe: "M",
    });
    refreshEleves(classeId);
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Élèves</h1>

      {/* Sélecteur Classe */}
      <div className="mb-4">
        <label className="mr-2 font-medium">Classe :</label>
        <select
          className="border p-2 rounded"
          value={classeId ?? ""}
          onChange={(e) => handleClasseChange(Number(e.target.value))}
        >
          <option value="">-- Choisir une classe --</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom} ({c.niveau})
            </option>
          ))}
        </select>
      </div>

      {/* Formulaire */}
      {classeId && (
        <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded mb-6">
          <div className="grid grid-cols-5 gap-3">
            <input
              className="border p-2 rounded"
              placeholder="Matricule"
              value={form.matricule}
              onChange={(e) =>
                setForm({ ...form, matricule: e.target.value })
              }
            />
            <input
              className="border p-2 rounded"
              placeholder="Nom"
              value={form.nom}
              onChange={(e) =>
                setForm({ ...form, nom: e.target.value })
              }
            />
            <input
              className="border p-2 rounded"
              placeholder="Prénom"
              value={form.prenom}
              onChange={(e) =>
                setForm({ ...form, prenom: e.target.value })
              }
            />
            <input
              type="date"
              className="border p-2 rounded"
              value={form.date_naissance}
              onChange={(e) =>
                setForm({ ...form, date_naissance: e.target.value })
              }
            />
            <select
              className="border p-2 rounded"
              value={form.sexe}
              onChange={(e) =>
                setForm({ ...form, sexe: e.target.value as "M" | "F" })
              }
            >
              <option value="M">Masculin</option>
              <option value="F">Féminin</option>
            </select>
          </div>

          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
            Ajouter l’élève
          </button>
        </form>
      )}

      {/* Liste */}
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 text-left">Matricule</th>
            <th className="p-2">Nom</th>
            <th className="p-2">Prénom</th>
            <th className="p-2">Sexe</th>
            <th className="p-2">Naissance</th>
          </tr>
        </thead>
        <tbody>
          {eleves.map((e) => (
            <tr key={e.id} className="border-t">
              <td className="p-2">{e.matricule}</td>
              <td className="p-2 text-center">{e.nom}</td>
              <td className="p-2 text-center">{e.prenom}</td>
              <td className="p-2 text-center">{e.sexe}</td>
              <td className="p-2 text-center">{e.date_naissance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
