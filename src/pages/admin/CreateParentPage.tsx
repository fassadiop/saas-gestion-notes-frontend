import { useEffect, useState } from "react";
import { getEleves } from "../../api/eleves";
import { getClasses } from "../../api/classes";
import { createParent } from "../../api/parent";
import { getAnnees } from "../../api/annees";

export default function CreateParentPage() {
  const [classes, setClasses] = useState<any[]>([]);
  const [classeId, setClasseId] = useState<number | null>(null);
  const [eleves, setEleves] = useState<any[]>([]);
  const [anneeId, setAnneeId] = useState<number | null>(null);
  const [annees, setAnnees] = useState<any[]>([]);

  const [form, setForm] = useState({
    prenom: "",
    nom: "",
    telephone: "",     // 🔑 username
    email: "",         // optionnel
    eleves: [] as number[],
  });

  useEffect(() => {
    getAnnees().then(setAnnees);
  }, []);

  /* =========================
     Chargement des classes
  ========================= */
  useEffect(() => {
    if (!anneeId) return;
    getClasses(anneeId).then(setClasses);
  }, [anneeId]);

  /* =========================
     Chargement des élèves
     (selon la classe)
  ========================= */
  useEffect(() => {
    if (classeId) {
      getEleves(classeId).then(setEleves);
    } else {
      setEleves([]);
    }
  }, [classeId]);

  /* =========================
     Soumission
  ========================= */
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.eleves.length === 0) {
      alert("Veuillez sélectionner au moins un élève.");
      return;
    }

    await createParent({
      ...form,
      user: {
        first_name: form.prenom,
        last_name: form.nom,
        email: form.email,
        telephone: form.telephone,
      },
    });
    alert("Parent créé avec succès ✔️");

    // reset formulaire
    setForm({
      prenom: "",
      nom: "",
      telephone: "",
      email: "",
      eleves: [],
    });
    setClasseId(null);
    setEleves([]);
  };

  return (
    <div className="space-y-6 max-w-xl">
      <h1 className="text-xl font-bold">
        Ajouter un parent
      </h1>

      <form
        onSubmit={submit}
        className="bg-white p-4 shadow rounded space-y-4"
      >
        {/* PRÉNOM */}
        <input
          className="border p-2 w-full"
          placeholder="Prénom"
          value={form.prenom}
          onChange={(e) =>
            setForm({ ...form, prenom: e.target.value })
          }
          required
        />

        {/* NOM */}
        <input
          className="border p-2 w-full"
          placeholder="Nom"
          value={form.nom}
          onChange={(e) =>
            setForm({ ...form, nom: e.target.value })
          }
          required
        />

        {/* TÉLÉPHONE (USERNAME) */}
        <input
          className="border p-2 w-full"
          placeholder="Téléphone (identifiant de connexion)"
          value={form.telephone}
          onChange={(e) =>
            setForm({ ...form, telephone: e.target.value })
          }
          required
        />

        {/* EMAIL (OPTIONNEL) */}
        <input
          className="border p-2 w-full"
          placeholder="Email (optionnel)"
          type="email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <select
          className="border p-2 w-full"
          value={anneeId ?? ""}
          onChange={(e) => {
            const id = Number(e.target.value);
            setAnneeId(id);
            setClasseId(null);
            setEleves([]);
          }}
          required
        >
          <option value="">-- Année --</option>
          {annees.map((a) => (
            <option key={a.id} value={a.id}>
              {a.libelle}
            </option>
          ))}
        </select>

        {/* CLASSE */}
        <select
          className="border p-2 w-full"
          value={classeId ?? ""}
          onChange={(e) => {
            const id = Number(e.target.value);
            setClasseId(id);
            setForm({ ...form, eleves: [] });
          }}
          required
        >
          <option value="">-- Classe --</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom}
            </option>
          ))}
        </select>

        {/* ÉLÈVES */}
        <label className="font-medium">
          Enfants
        </label>
        <select
          multiple
          className="border p-2 w-full"
          value={form.eleves.map(String)}
          disabled={!classeId}
          onChange={(e) =>
            setForm({
              ...form,
              eleves: Array.from(
                e.target.selectedOptions
              ).map((o) => Number(o.value)),
            })
          }
        >
          {eleves.map((e) => (
            <option key={e.id} value={e.id}>
              {e.nom_complet}
            </option>
          ))}
        </select>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Créer le parent
        </button>
      </form>
    </div>
  );
}
