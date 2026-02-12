import { useEffect, useState } from "react";
import { getClasses, createClasse } from "../../api/classes";
import { getAnnees } from "../../api/annees";
import type { Classe } from "../../api/classes";
import type { AnneeScolaire } from "../../api/annees";

export default function ClassesPage() {
  const [classes, setClasses] = useState<Classe[]>([]);
  const [annees, setAnnees] = useState<AnneeScolaire[]>([]);
  const [anneeId, setAnneeId] = useState<number | null>(null);

  const [form, setForm] = useState({
    nom: "",
    niveau: "",
    effectif_prevu: 0,
  });

  const refresh = async (aId: number) => {
    setClasses(await getClasses(aId));
  };

  useEffect(() => {
    getAnnees().then((data) => {
      setAnnees(data);
      const active = data.find((a) => a.actif);
      if (active) {
        setAnneeId(active.id);
        refresh(active.id);
      }
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!anneeId) return;

    await createClasse({ ...form, annee: anneeId });
    setForm({ nom: "", niveau: "", effectif_prevu: 0 });
    refresh(anneeId);
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Classes</h1>

      {/* Sélecteur Année */}
      <div className="mb-4">
        <label className="mr-2 font-medium">Année scolaire :</label>
        <select
          className="border p-2 rounded"
          value={anneeId ?? ""}
          onChange={(e) => {
            const id = Number(e.target.value);
            setAnneeId(id);
            refresh(id);
          }}
        >
          <option value="">-- Choisir --</option>
          {annees.map((a) => (
            <option key={a.id} value={a.id}>
              {a.libelle} {a.actif ? "(active)" : ""}
            </option>
          ))}
        </select>
      </div>

      {/* Formulaire */}
      {anneeId && (
        <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded mb-6">
          <div className="grid grid-cols-3 gap-4">
            <input
              className="border p-2 rounded"
              placeholder="Nom (CP A)"
              value={form.nom}
              onChange={(e) =>
                setForm({ ...form, nom: e.target.value })
              }
            />
            <input
              className="border p-2 rounded"
              placeholder="Niveau (CP)"
              value={form.niveau}
              onChange={(e) =>
                setForm({ ...form, niveau: e.target.value })
              }
            />
            <input
              type="number"
              className="border p-2 rounded"
              placeholder="Effectif prévu"
              value={form.effectif_prevu}
              onChange={(e) =>
                setForm({
                  ...form,
                  effectif_prevu: Number(e.target.value),
                })
              }
            />
          </div>

          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">
            Ajouter la classe
          </button>
        </form>
      )}

      {/* Liste */}
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 text-left">Nom</th>
            <th className="p-2">Niveau</th>
            <th className="p-2">Effectif prévu</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="p-2">{c.nom}</td>
              <td className="p-2 text-center">{c.niveau}</td>
              <td className="p-2 text-center">{c.effectif_prevu}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
