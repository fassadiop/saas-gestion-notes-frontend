import { useEffect, useState } from "react";

import {
  getEleves,
  createEleve,
  updateEleve,
  deleteEleve,
} from "../../api/eleves";
import { getClasses } from "../../api/classes";
import type { Eleve } from "../../api/eleves";
import type { Classe } from "../../api/classes";
import { useAnnee } from "../../context/AnneeContext";

export default function ElevesPage() {
  // ---------------- STATE ----------------
  const [classes, setClasses] = useState<Classe[]>([]);
  const [classeId, setClasseId] = useState<number | null>(null);
  const [eleves, setEleves] = useState<Eleve[]>([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [editingEleve, setEditingEleve] = useState<Eleve | null>(null);

  const [form, setForm] = useState({
    matricule: "",
    nom: "",
    prenom: "",
    date_naissance: "",
    sexe: "M" as "M" | "F",
  });

  // ---------------- CONTEXT ----------------
  const { anneeId, loading: anneeLoading } = useAnnee();

  // ---------------- EFFECTS ----------------
  useEffect(() => {
    if (!anneeId) return;

    const fetchClasses = async () => {
      try {
        const data = await getClasses(anneeId);
        setClasses(data);
      } catch (error) {
        console.error("Erreur chargement classes", error);
      }
    };

    fetchClasses();
  }, [anneeId]);

  const refreshEleves = async (cid: number) => {
    setLoading(true);
    try {
      const data = await getEleves(cid);
      setEleves(data);
    } catch (error) {
      console.error("Erreur chargement élèves", error);
    } finally {
      setLoading(false);
    }
  };

  // ---------------- HANDLERS ----------------
  const handleClasseChange = async (id: number) => {
    setClasseId(id);
    await refreshEleves(id);
  };

  const handleEdit = (eleve: Eleve) => {
    setEditingEleve(eleve);
    setForm({
      matricule: eleve.matricule,
      nom: eleve.nom,
      prenom: eleve.prenom,
      date_naissance: eleve.date_naissance,
      sexe: eleve.sexe,
    });
    setOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Supprimer cet élève ?")) return;
    await deleteEleve(id);
    if (classeId) refreshEleves(classeId);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!classeId) return;

    try {
      if (editingEleve) {
        // ✅ UPDATE
        await updateEleve(editingEleve.id, {
          ...form,
          classe: classeId,
        });
      } else {
        // ✅ CREATE
        await createEleve({ ...form, classe: classeId });
      }

      // reset
      setEditingEleve(null);
      setOpen(false);

      setForm({
        matricule: "",
        nom: "",
        prenom: "",
        date_naissance: "",
        sexe: "M",
      });

      refreshEleves(classeId);
    } catch (error) {
      console.error("Erreur submit", error);
    }
  };

  // ---------------- UI STATES ----------------
  if (anneeLoading) {
    return (
      <div className="p-6 animate-pulse space-y-4">
        <div className="h-6 w-1/3 bg-gray-200 rounded" />
        <div className="h-10 w-full bg-gray-200 rounded" />
      </div>
    );
  }

  if (!anneeId) {
    return (
      <div className="p-6 text-red-500">
        Aucune année scolaire active
      </div>
    );
  }

  // ---------------- RENDER ----------------
  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Gestion des élèves</h1>
        <p className="text-gray-500">
          Administration des élèves par classe
        </p>
      </div>

      {/* TOOLBAR */}
      <div className="flex items-center gap-4">
        <select
          className="border p-2 rounded"
          value={classeId ?? ""}
          onChange={(e) => handleClasseChange(Number(e.target.value))}
        >
          <option value="">Choisir une classe</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom} ({c.niveau})
            </option>
          ))}
        </select>

        <button
          onClick={() => setOpen(true)}
          disabled={!classeId}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          + Ajouter élève
        </button>
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="p-6 text-gray-500">Chargement des élèves...</div>
      ) : classeId ? (
        <div className="bg-white rounded shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 text-sm">
              <tr>
                <th className="p-3 text-left">Matricule</th>
                <th className="p-3 text-center">Nom</th>
                <th className="p-3 text-center">Prénom</th>
                <th className="p-3 text-center">Sexe</th>
                <th className="p-3 text-center">Naissance</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {eleves.map((e) => (
                <tr key={e.id} className="border-t hover:bg-gray-50">
                  <td className="p-3">{e.matricule}</td>
                  <td className="text-center">{e.nom}</td>
                  <td className="text-center">{e.prenom}</td>
                  <td className="text-center">{e.sexe}</td>
                  <td className="text-center">{e.date_naissance}</td>
                  <td className="text-center space-x-2">
                    <button
                      onClick={() => handleEdit(e)}
                      className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-blue-300 text-white-700"
                    >
                      Modifier
                    </button>

                    <button
                      onClick={() => handleDelete(e.id)}
                      className="inline-flex items-center px-2 py-1 text-xs font-medium rounded-full bg-red-300 text-white-700"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {eleves.length === 0 && (
            <div className="p-6 text-center text-gray-500">
              Aucun élève dans cette classe
            </div>
          )}
        </div>
      ) : (
        <div className="text-gray-500">
          Veuillez sélectionner une classe
        </div>
      )}

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl w-[500px] space-y-4"
          >
            <h2 className="text-lg font-semibold">
              Ajouter un élève
            </h2>

            <input
              className="w-full border p-2 rounded"
              placeholder="Matricule"
              value={form.matricule}
              onChange={(e) =>
                setForm({ ...form, matricule: e.target.value })
              }
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Nom"
              value={form.nom}
              onChange={(e) =>
                setForm({ ...form, nom: e.target.value })
              }
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Prénom"
              value={form.prenom}
              onChange={(e) =>
                setForm({ ...form, prenom: e.target.value })
              }
            />

            <input
              type="date"
              className="w-full border p-2 rounded"
              value={form.date_naissance}
              onChange={(e) =>
                setForm({
                  ...form,
                  date_naissance: e.target.value,
                })
              }
            />

            <select
              className="w-full border p-2 rounded"
              value={form.sexe}
              onChange={(e) =>
                setForm({
                  ...form,
                  sexe: e.target.value as "M" | "F",
                })
              }
            >
              <option value="M">Masculin</option>
              <option value="F">Féminin</option>
            </select>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-4 py-2 border rounded"
              >
                Annuler
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}