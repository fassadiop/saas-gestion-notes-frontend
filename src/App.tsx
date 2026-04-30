import { BrowserRouter } from "react-router-dom";
import AppRoutes from "@/routes/AppRoutes";
import { AuthProvider } from "@/auth/AuthContext";
import { AnneeProvider } from "@/context/AnneeContext";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AnneeProvider>

          <Toaster position="top-right" />

          <AppRoutes />

        </AnneeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}