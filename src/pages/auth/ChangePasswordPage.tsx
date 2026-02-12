import { useState } from "react";
import api from "../../api/axios";

export default function ChangePasswordPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await api.post("/change-password/", { password });
      window.location.href = "/";
    } catch (err: any) {
      setError(
        err.response?.data?.detail?.[0] ||
        "Erreur lors du changement"
      );
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-6 shadow rounded">
      <h1 className="text-xl font-bold mb-4">
        Changement de mot de passe requis
      </h1>

      {error && (
        <p className="text-red-600 text-sm mb-3">{error}</p>
      )}

      <form onSubmit={submit} className="space-y-4">
        <input
          type="password"
          placeholder="Nouveau mot de passe"
          className="border p-2 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Valider
        </button>
      </form>
    </div>
  );
}
