import { useState } from "react";
import { createAdminTenant } from "../../api/adminTenants";
import type { Tenant } from "../../api/tenants";

interface Props {
  tenants: Tenant[];
  onSuccess: () => void;
}

export default function AdminTenantForm({ tenants, onSuccess }: Props) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tenantId, setTenantId] = useState<number | "">("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (!username || !email || !password || !tenantId) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    try {
      setLoading(true);
      await createAdminTenant({
        username,
        email,
        role: "ADMIN_TENANT",
        password,
        tenant: tenantId as number,
      });
      onSuccess();
    } catch {
      setError("Erreur lors de la création");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {error && (
        <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-2">
          {error}
        </div>
      )}

      <input
        className="w-full border rounded-lg px-3 py-2"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        className="w-full border rounded-lg px-3 py-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="w-full border rounded-lg px-3 py-2"
        placeholder="Mot de passe initial"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <select
        className="w-full border rounded-lg px-3 py-2"
        value={tenantId}
        onChange={(e) => setTenantId(Number(e.target.value))}
      >
        <option value="">— Sélectionner un établissement —</option>
        {tenants.map((t) => (
          <option key={t.id} value={t.id}>
            {t.nom}
          </option>
        ))}
      </select>

      <button
        onClick={submit}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full disabled:opacity-50"
      >
        {loading ? "Création..." : "Créer l’administrateur"}
      </button>
    </div>
  );
}
