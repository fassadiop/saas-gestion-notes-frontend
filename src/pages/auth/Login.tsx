import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  GraduationCap,
  Eye,
  EyeOff,
} from "lucide-react";

import { loginApi } from "@/api/auth";
import { useAuth } from "@/auth/AuthContext";
import { roleRedirect } from "@/auth/roleRedirect";

import logo from "@/assets/images/logo.png";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
    <div className="min-h-screen bg-[#F7FAFD] flex overflow-hidden">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden bg-[#4E97D1] text-white">

        {/* BACKGROUND DECOR */}
        <div className="absolute inset-0">

          <div className="absolute top-[-120px] right-[-120px] h-[320px] w-[320px] rounded-full border border-white/20"></div>

          <div className="absolute bottom-[-100px] left-[-100px] h-[260px] w-[260px] rounded-full border border-white/10"></div>

          <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl"></div>

        </div>

        <div className="relative z-10 flex flex-col justify-between p-14 w-full">

          {/* TOP */}
          <div>

            <img
              src={logo}
              alt="SamaBulletinDeNote"
              className="h-16 w-auto object-contain"
            />

            <div className="mt-14 max-w-xl">

              <p className="uppercase tracking-[0.25em] text-sm text-blue-100">
                Plateforme éducative moderne
              </p>

              <h1 className="text-5xl font-bold leading-tight mt-6">
                Gérez les bulletins scolaires avec sécurité et simplicité
              </h1>

              <p className="mt-8 text-blue-100 text-lg leading-relaxed">
                Une plateforme moderne de gestion pédagogique,
                conçue pour les établissements, enseignants,
                parents et structures éducatives.
              </p>

            </div>

            {/* FEATURES */}
            <div className="grid grid-cols-2 gap-5 mt-14">

              <FeatureCard
                icon={<ShieldCheck size={22} />}
                title="Sécurité avancée"
                desc="Workflow sécurisé et validation des bulletins"
              />

              <FeatureCard
                icon={<GraduationCap size={22} />}
                title="Gestion pédagogique"
                desc="Notes, bulletins et suivi scolaire centralisés"
              />

              <FeatureCard
                icon={<Lock size={22} />}
                title="Accès sécurisé"
                desc="Authentification et rôles multi-utilisateurs"
              />

              <FeatureCard
                icon={<ShieldCheck size={22} />}
                title="Architecture moderne"
                desc="Plateforme SaaS évolutive et fiable"
              />

            </div>
          </div>

          {/* BOTTOM */}
          <div className="flex items-center justify-between text-sm text-blue-100">

            <p>
              © {new Date().getFullYear()} SamaBulletinDeNote
            </p>

            <p>
              Produit conçu par{" "}
              <span className="font-semibold text-white">
                SYNERA
              </span>
            </p>

          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex items-center justify-center px-6 py-10">

        <div className="w-full max-w-md">

          {/* MOBILE LOGO */}
          <div className="lg:hidden flex justify-center mb-10">
            <img
              src={logo}
              alt="Logo"
              className="h-16 object-contain"
            />
          </div>

          {/* CARD */}
          <div className="bg-white border border-gray-200 rounded-[36px] shadow-2xl p-8 md:p-10">

            {/* HEADER */}
            <div className="text-center">

              <div className="bg-[#EEF6FD] text-[#4E97D1] h-20 w-20 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
                <Lock size={34} />
              </div>

              <h2 className="text-4xl font-bold text-gray-900 mt-8">
                Connexion
              </h2>

              <p className="text-gray-500 mt-4 text-lg">
                Accédez à votre espace sécurisé
              </p>

            </div>

            {/* ERROR */}
            {error && (
              <div className="mt-8 bg-red-50 border border-red-200 text-red-600 rounded-2xl p-4 text-sm">
                {error}
              </div>
            )}

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="space-y-6 mt-10"
            >

              {/* USERNAME */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Nom d’utilisateur
                </label>

                <input
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 outline-none focus:ring-2 focus:ring-[#4E97D1] transition-all"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              {/* PASSWORD */}
              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Mot de passe
                </label>

                <div className="relative">

                  <input
                    type={showPassword ? "text" : "password"}
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 pr-14 outline-none focus:ring-2 focus:ring-[#4E97D1] transition-all"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#4E97D1]"
                  >
                    {showPassword ? (
                      <EyeOff size={22} />
                    ) : (
                      <Eye size={22} />
                    )}
                  </button>

                </div>
              </div>

              {/* BUTTON */}
              <button
                disabled={loading}
                className="w-full bg-[#4E97D1] hover:opacity-95 text-white font-semibold py-4 rounded-2xl transition-all shadow-lg shadow-blue-100 text-lg"
              >
                {loading
                  ? "Connexion..."
                  : "Se connecter"}
              </button>

            </form>

            {/* FOOTER */}
            <div className="mt-10 pt-6 border-t border-gray-100 text-center">

              <p className="text-sm text-gray-500">
                Plateforme de gestion des bulletins scolaires
              </p>

              <p className="mt-2 text-xs text-gray-400">
                Sécurisé • Moderne • Multi-utilisateurs
              </p>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: any) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-5">

      <div className="bg-white/15 h-12 w-12 rounded-2xl flex items-center justify-center">
        {icon}
      </div>

      <h3 className="font-semibold text-lg mt-5">
        {title}
      </h3>

      <p className="text-sm text-blue-100 mt-3 leading-relaxed">
        {desc}
      </p>
    </div>
  );
}