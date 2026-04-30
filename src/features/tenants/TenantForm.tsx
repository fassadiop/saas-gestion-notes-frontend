import { useEffect, useState } from "react";
import { createTenant, updateTenant } from "../../api/tenants";
import type { Tenant } from "../../api/tenants";

interface Props {
  tenant?: Tenant;
  onSuccess: () => void;
}

export default function TenantForm({ tenant, onSuccess }: Props) {
  const [nom, setNom] = useState("");
  const [code, setCode] = useState("");
  const [localisation, setLocalisation] = useState("");
  const [actif, setActif] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (tenant) {
      setNom(tenant.nom);
      setCode(tenant.code);
      setLocalisation(tenant.localisation || "");
      setActif(tenant.actif);
    }
  }, [tenant]);

  const submit = async () => {
    if (!nom || !code) {
      setError("Nom et code sont obligatoires");
      return;
    }

    try {
      setLoading(true);
      if (tenant) {
        await updateTenant(tenant.id, {
          nom,
          code,
          localisation,
        });
      } else {
        await createTenant({
          nom,
          code,
          localisation,
          type: "PUBLIC",
        });
      }
      onSuccess();
    } catch {
      setError("Erreur lors de l’enregistrement");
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
        placeholder="Nom de l’établissement"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      <input
        className="w-full border rounded-lg px-3 py-2"
        placeholder="Code"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        disabled={!!tenant} // code non modifiable après création
      />

      <input
        className="w-full border rounded-lg px-3 py-2"
        placeholder="Localisation"
        value={localisation}
        onChange={(e) => setLocalisation(e.target.value)}
      />

      {tenant && (
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={actif}
            onChange={() => setActif(!actif)}
          />
          Établissement actif
        </label>
      )}

      <button
        onClick={submit}
        disabled={loading}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full disabled:opacity-50"
      >
        {loading ? "Enregistrement..." : "Valider"}
      </button>
    </div>
  );
}
