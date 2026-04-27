//src/auth/AuthContext.tsx

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import type { User } from "../types/user";
import api from "../api/axios";
import { roleRedirect } from "./roleRedirect";
import { useLocation } from "react-router-dom";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>(null!);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const login = (user: User, token: string) => {
    localStorage.setItem("access_token", token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    setUser(null);
    navigate("/login", { replace: true });
  };

  const refreshUser = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) {
      setUser(null);
      setLoading(false);

      if (location.pathname !== "/login") {
        navigate("/login", { replace: true });
      }

      return;
    }

    try {
      const res = await api.get<User>("/me/");
      setUser(res.data);
    } catch (e) {
      console.error("refreshUser failed", e);

      localStorage.removeItem("access_token");
      setUser(null);

      navigate("/login", { replace: true });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  // 🔴 REDIRECTION AUTOMATIQUE (CE QUI MANQUAIT)
  useEffect(() => {
  if (loading || !user) return;

  const target = roleRedirect({
    role: user.role,
    mustChangePassword: user.must_change_password,
  });

  // 🔐 Rediriger uniquement si on est sur login ou racine
  if (location.pathname === "/" || location.pathname === "/login") {
    navigate(target, { replace: true });
  }
}, [user, loading, navigate, location.pathname]);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
