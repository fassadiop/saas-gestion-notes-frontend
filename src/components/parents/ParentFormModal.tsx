import React, { useEffect, useState } from "react";
import { createParent, updateParent } from "../../api/parent";
import { getEleves, type Eleve } from "../../api/eleves";
import { getClasses, type Classe } from "../../api/classes";
import { getAnneeActive } from "../../api/annees";
/* =======================
   Types
======================= */

interface ParentFormState {
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  cni: string;
  classeId?: number;
  eleves: number[];
}

interface ParentFormModalProps {
  parent?: {
    id: number;
    user: {
      first_name: string;
      last_name: string;
      telephone: string;
      cni: string;
      email: string;
      username: string;
    };
    eleves:  {
      id: number;
      prenom: string;
      nom: string;
    }[];
  };
  onClose: () => void;
  onSaved: () => void;
}

/* =======================
   Component
======================= */

export default function ParentFormModal({
  parent,
  onClose,
  onSaved,
}: ParentFormModalProps) {
  /* 🔒 FORM STATE TYPÉ (CAUSE PRINCIPALE DU BUG) */
  const [form, setForm] = useState<ParentFormState>({
    prenom: parent?.user.first_name ?? "",
    nom: parent?.user.last_name ?? "",
    email: parent?.user.email ?? "",
    telephone: parent?.user.telephone ?? "",
    cni: parent?.user.cni ?? "",
    classeId: undefined,
    eleves: parent?.eleves?.map(e => e.id) ?? [],
  });

  const [anneeId, setAnneeId] = useState<number | null>(null);
  const [classes, setClasses] = useState<Classe[]>([]);
  const [eleves, setEleves] = useState<Eleve[]>([]);
  const [loadingEleves, setLoadingEleves] = useState(false);

  /* =======================
     Load classes
  ======================= */
  useEffect(() => {
    getAnneeActive().then(a => setAnneeId(a.id));
  }, []);

  useEffect(() => {
    if (!anneeId) return;
    getClasses(anneeId).then(setClasses);
  }, [anneeId]);

  /* =======================
     Load élèves by classe
  ======================= */
  useEffect(() => {
    if (!form.classeId) return;

    setLoadingEleves(true);
    getEleves(form.classeId).then((data) => {
      setEleves(data);
      setLoadingEleves(false);
    });
  }, [form.classeId]);

  /* =======================
     Toggle élève
  ======================= */
  const toggleEleve = (id: number) => {
    setForm((prev) => ({
      ...prev,
      eleves: prev.eleves.includes(id)
        ? prev.eleves.filter((e) => e !== id) // e est maintenant number ✅
        : [...prev.eleves, id],
    }));
  };

  /* =======================
     Submit
  ======================= */
  const submit = async () => {
    const payload = {
      user: {
        first_name: form.prenom,
        last_name: form.nom,
        email: form.email,
        telephone: form.telephone,
        cni: form.cni,
      },
      eleves: form.eleves,
    };

    if (parent) {
      await updateParent(parent.id, payload);
    } else {
      await createParent(payload);
    }

    onSaved();
    onClose();
  };

  /* =======================
     Render
  ======================= */
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-[520px] space-y-4 max-h-[90vh] overflow-y-auto">
        <h2 className="font-bold text-lg">
          {parent ? "Modifier parent" : "Nouveau parent"}
        </h2>

        {/* Infos parent */}
        <input
          className="w-full border p-2"
          placeholder="Prénom"
          value={form.prenom}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm({ ...form, prenom: e.target.value })
          }
        />

        <input
          className="w-full border p-2"
          placeholder="Nom"
          value={form.nom}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm({ ...form, nom: e.target.value })
          }
        />

        <input
          className="w-full border p-2"
          placeholder="Téléphone"
          value={form.telephone}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm({ ...form, telephone: e.target.value })
          }
        />

        <input
          className="w-full border p-2"
          placeholder="CNI"
          value={form.cni}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm({ ...form, cni: e.target.value })
          }
        />

        <input
          className="w-full border p-2"
          placeholder="Email"
          value={form.email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {/* Sélecteur classe */}
        <select
          className="w-full border p-2"
          value={form.classeId ?? ""}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            setForm({
              ...form,
              classeId: Number(e.target.value) || undefined,
              eleves: [],
            })
          }
        >
          <option value="">— Choisir une classe —</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nom}
            </option>
          ))}
        </select>

        {/* Sélecteur élèves */}
        <div className="border rounded p-3">
          <p className="font-semibold mb-2">Élèves</p>

          {!form.classeId ? (
            <p className="italic text-gray-500">
              Sélectionnez d’abord une classe.
            </p>
          ) : loadingEleves ? (
            <p className="italic text-gray-500">Chargement des élèves…</p>
          ) : eleves.length === 0 ? (
            <p className="italic text-gray-500">Aucun élève trouvé.</p>
          ) : (
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {eleves.map((e) => (
                <label key={e.id} className="flex gap-2 items-center">
                  <input
                    type="checkbox"
                    checked={form.eleves.includes(e.id)}
                    onChange={() => toggleEleve(e.id)}
                  />
                  <span>
                    {e.prenom} {e.nom}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose}>Annuler</button>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded"
            onClick={submit}
          >
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}
