import { useEffect, useState } from "react";
import api from "../../api/axios";
import DataTable from "./components/datatable/DataTable";
import UserModal from "./components/forms/UserModal";

const UsersPage = () => {
  const [users, setUsers] = useState<any[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [openModal, setOpenModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const fetchUsers = async (url = "/users/") => {
    setLoading(true);
    const res = await api.get(url);

    setUsers(res.data.results);
    setNext(res.data.next);

    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const columns = [
    {
      header: "Username",
      accessor: "username",
    },
    {
      header: "Nom",
      render: (u: any) => `${u.first_name} ${u.last_name}`,
    },
    {
      header: "IEF",
      render: (u: any) => (
          u.inspection_nom ? (
          <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
              {u.inspection_nom}
          </span>
          ) : "-"
      ),
    },
    {
      header: "Rôle",
      render: (u: any) => (
        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
          {u.role}
        </span>
      ),
    },
    {
      header: "Statut",
      render: (u: any) => (
        <span className={`px-2 py-1 rounded text-xs ${
          u.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        }`}>
          {u.is_active ? "Actif" : "Inactif"}
        </span>
      ),
    },
    {
      header: "Actions",
      render: (u: any) => (
        <div className="flex gap-2">
          <button
            onClick={() => {
              setSelectedUser(u);
              setOpenModal(true);
            }}
            className="text-sm bg-blue-400 px-3 py-1 border rounded hover:bg-blue-100"
          >
            Edit
          </button>

          <button
            onClick={async () => {
              if (confirm("Supprimer ?")) {
                await api.delete(`/users/${u.id}/`);
                fetchUsers();
              }
            }}
            className="text-sm bg-red-400 px-3 py-1 border rounded hover:bg-red-100"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">

      <div className="flex justify-between">
        <h2 className="text-xl font-semibold">
          Gestion des utilisateurs
        </h2>

        <button
          onClick={() => {
            setSelectedUser(null);
            setOpenModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Ajouter
        </button>
      </div>

      {loading ? (
        <div>Chargement...</div>
      ) : (
        <DataTable data={users} columns={columns} />
      )}

      {next && (
        <button
          onClick={() => fetchUsers(next)}
          className="mt-4 px-4 py-2 border rounded"
        >
          Charger plus
        </button>
      )}

      {openModal && (
        <UserModal
          user={selectedUser}
          onClose={() => setOpenModal(false)}
          onSuccess={() => {
            fetchUsers();
            setOpenModal(false);
          }}
        />
      )}

    </div>
  );
};

export default UsersPage;