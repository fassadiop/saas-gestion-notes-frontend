// src/pages/saas/components/forms/UserScopeForm.tsx

import { useState } from "react";

const UserScopeForm = ({ onSubmit }: any) => {
  const [form, setForm] = useState({
    inspection: "",
    academie: "",
    date_debut: "",
    date_fin: "",
    actif: true,
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow space-y-4">

      <input
        placeholder="Inspection ID"
        className="border p-2 w-full"
        onChange={(e) =>
          setForm({ ...form, inspection: e.target.value })
        }
      />

      <input
        placeholder="Académie ID"
        className="border p-2 w-full"
        onChange={(e) =>
          setForm({ ...form, academie: e.target.value })
        }
      />

      <input
        type="date"
        className="border p-2 w-full"
        onChange={(e) =>
          setForm({ ...form, date_debut: e.target.value })
        }
      />

      <input
        type="date"
        className="border p-2 w-full"
        onChange={(e) =>
          setForm({ ...form, date_fin: e.target.value })
        }
      />

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={form.actif}
          onChange={(e) =>
            setForm({ ...form, actif: e.target.checked })
          }
        />
        Actif
      </label>

      <button className="bg-green-600 text-white px-4 py-2 rounded">
        Ajouter affectation
      </button>

    </form>
  );
};

export default UserScopeForm;