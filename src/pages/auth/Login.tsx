// src/pages/auth/Login.tsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginApi } from "../../api/auth";
import { useAuth } from "../../auth/AuthContext";
import { roleRedirect } from "../../auth/roleRedirect";

import logo from "../../assets/images/logo.png";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await loginApi({ username, password });
      login(res.user, res.access);
      navigate(
        roleRedirect({
          role: res.user.role,
          mustChangePassword: res.user.must_change_password,
        })
      );
    } catch {
      setError("Identifiants incorrects");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      
      {/* LEFT SIDE - BRANDING */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-blue-700 via-blue-600 to-green-500 text-white p-12 flex-col justify-between">
        
        <div>
          <img src={logo} alt="Logo" className="w-40 mb-8" />
          <h1 className="text-4xl font-bold leading-tight">
            SamaBulletinDeNote
          </h1>
          <p className="mt-4 text-blue-100 text-lg">
            Plateforme nationale de gestion des évaluations scolaires
          </p>
        </div>

        <div className="text-sm text-blue-100 opacity-80">
          Digitalisation du système éducatif – Sénégal 🇸🇳
        </div>
      </div>

      {/* RIGHT SIDE - LOGIN */}
      <div className="flex w-full lg:w-1/2 items-center justify-center bg-slate-50 px-6">
        
        <div className="w-full max-w-md">
          
          {/* Card */}
          <div className="bg-white/80 backdrop-blur-xl border border-slate-200 shadow-xl rounded-2xl p-8">
            
            {/* Logo mobile */}
            <div className="lg:hidden flex justify-center mb-6">
              <img src={logo} alt="Logo" className="w-28" />
            </div>

            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-slate-800">
                Connexion
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Accédez à votre espace sécurisé
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">
                  Nom d’utilisateur
                </label>
                <input
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 mb-1">
                  Mot de passe
                </label>
                <input
                  type="password"
                  className="w-full rounded-xl border border-slate-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-green-500 hover:opacity-90 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center"
              >
                {loading ? (
                  <span className="animate-pulse">Connexion...</span>
                ) : (
                  "Se connecter"
                )}
              </button>
            </form>

            {/* Footer */}
            <div className="mt-6 text-center text-xs text-slate-400">
              © {new Date().getFullYear()} – Ministère de l'Éducation nationale
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}