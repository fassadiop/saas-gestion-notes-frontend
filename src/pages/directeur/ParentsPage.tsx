// src/pages/directeur/ParentsPage.tsx

import { useEffect, useState } from "react";
import { getParents, deleteParent, type Parent } from "../../api/parent";
import ParentFormModal from "../../components/parents/ParentFormModal";
import { DataTable } from "../../components/ui/DataTable";
import { resetParentPassword } from "../../api/parent";

export default function ParentsPage() {
  const [parents, setParents] = useState<Parent[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Parent | undefined>(undefined);

  const load = async () => {
    setLoading(true);
    const data = await getParents();
    setParents(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const columns = [
    {
      header: "Nom",
      accessorFn: (p: Parent) =>
        `${p.user.first_name} ${p.user.last_name}`,
    },
    {
      header: "Téléphone",
      accessorFn: (p: Parent) => p.user.username,
    },
    {
      header: "Email",
      accessorFn: (p: Parent) => p.user.email,
    },
    {
      header: "Actions",
      cell: ({ row }: any) => {
        const parent = row.original as Parent;

        return (
          <div className="flex gap-2">
            <button
              className="text-blue-600 hover:underline"
              onClick={() => {
                setSelected(parent);
                setOpen(true);
              }}
            >
              Modifier
            </button>

            <button
              className="text-red-600 hover:underline"
              onClick={async () => {
                if (confirm("Supprimer ce parent ?")) {
                  await deleteParent(parent.id);
                  load();
                }
              }}
            >
              Supprimer
            </button>
            <button
                className="text-orange-600 hover:underline"
                onClick={async () => {
                    if (!confirm("Réinitialiser le mot de passe de ce parent ?")) return;

                    const res = await resetParentPassword(parent.id);

                    alert(
                    `Mot de passe temporaire : ${res.temporary_password}\n\n` +
                    `⚠️ À communiquer au parent.\n` +
                    `Il devra le changer à la prochaine connexion.`
                    );
                }}
                >
                Reset mot de passe
                </button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Parents</h1>
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => {
            setSelected(undefined);
            setOpen(true);
          }}
        >
          + Nouveau parent
        </button>
      </div>

      {loading ? (
        <p className="italic text-gray-500">Chargement...</p>
      ) : (
        <DataTable data={parents} columns={columns} />
      )}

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
