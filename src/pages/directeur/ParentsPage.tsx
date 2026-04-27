// src/pages/directeur/ParentsPage.tsx

import { useEffect, useState } from "react";
import {
  getParents,
  deleteParent,
  type Parent,
  resetParentPassword,
} from "../../api/parent";
import ParentFormModal from "../../components/parents/ParentFormModal";
import { DataTable } from "../../components/ui/DataTable";

export default function ParentsPage() {
  const [parents, setParents] = useState<Parent[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Parent | undefined>(undefined);
  const [actionLoadingId, setActionLoadingId] = useState<number | null>(null);

  /* =========================
     LOAD DATA
  ========================= */
  const load = async () => {
    try {
      setLoading(true);
      const data = await getParents();
      setParents(data);
    } catch (e) {
      alert("Erreur lors du chargement des parents");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  /* =========================
     ACTIONS
  ========================= */
  const handleDelete = async (id: number) => {
    if (!confirm("Supprimer ce parent ?")) return;

    try {
      setActionLoadingId(id);
      await deleteParent(id);
      await load();
    } catch {
      alert("Erreur lors de la suppression");
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleResetPassword = async (id: number) => {
    if (!confirm("Réinitialiser le mot de passe ?")) return;

    try {
      setActionLoadingId(id);
      const res = await resetParentPassword(id);

      // UX premium → copie automatique
      await navigator.clipboard.writeText(res.temporary_password);

      alert(
        `Mot de passe copié ✔️\n\n${res.temporary_password}\n\n` +
          `⚠️ À communiquer au parent`
      );
    } catch {
      alert("Erreur lors de la réinitialisation");
    } finally {
      setActionLoadingId(null);
    }
  };

  /* =========================
     TABLE COLUMNS
  ========================= */
  const columns = [
    {
      header: "Nom",
      accessorFn: (p: Parent) =>
        `${p.user.first_name} ${p.user.last_name}`,
    },
    {
      header: "Email",
      accessorFn: (p: Parent) => p.user.email,
    },
    {
      header: "Téléphone",
      cell: ({ row }: any) => (
        <span className="px-2 py-1 bg-gray-100 rounded text-sm">
          {row.original.user.telephone}
        </span>
      ),
    },
    {
      header: "CNI",
      accessorFn: (p: Parent) => p.user.cni,
    },
    {
      header: "Élèves",
      cell: ({ row }: any) => {
        const eleves = row.original.eleves;

        return (
          <div className="flex flex-wrap gap-1">
            {eleves.map((e: any) => (
              <span
                key={e.id}
                className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs"
              >
                {e.prenom} {e.nom}
              </span>
            ))}
          </div>
        );
      }
    },
    {
      header: "Actions",
      cell: ({ row }: any) => {
        const parent = row.original as Parent;
        const isLoading = actionLoadingId === parent.id;

        return (
          <div className="flex gap-2">

            {/* Modifier */}
            <button
              className="px-3 py-1 text-sm rounded bg-blue-50 text-blue-600 hover:bg-blue-100"
              onClick={() => {
                setSelected(parent);
                setOpen(true);
              }}
            >
              ✏️
            </button>

            {/* Reset password */}
            <button
              className="px-3 py-1 text-sm rounded bg-orange-50 text-orange-600 hover:bg-orange-100"
              onClick={() => handleResetPassword(parent.id)}
              disabled={isLoading}
            >
              🔑
            </button>

            {/* Supprimer */}
            <button
              className="px-3 py-1 text-sm rounded bg-red-50 text-red-600 hover:bg-red-100"
              onClick={() => handleDelete(parent.id)}
              disabled={isLoading}
            >
              🗑️
            </button>
          </div>
        );
      },
    },
  ];

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">👨‍👩‍👧 Parents</h1>
          <p className="text-sm text-gray-500">
            {parents.length} parent(s) enregistré(s)
          </p>
        </div>

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
          onClick={() => {
            setSelected(undefined);
            setOpen(true);
          }}
        >
          + Nouveau parent
        </button>
      </div>

      {/* TABLE / LOADING */}
      {loading ? (
        <div className="flex items-center justify-center py-10">
          <div className="animate-spin h-6 w-6 border-2 border-blue-600 border-t-transparent rounded-full"></div>
        </div>
      ) : (
        <DataTable data={parents} columns={columns} />
      )}

      {/* MODAL */}
      {open && (
        <ParentFormModal
          parent={selected}
          onClose={() => setOpen(false)}
          onSaved={load}
        />
      )}
    </div>
  );
}