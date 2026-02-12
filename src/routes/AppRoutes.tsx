import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import Unauthorized from "../pages/auth/Unauthorized";
import RequireAuth from "../auth/RequireAuth";
import { Roles } from "../rbac/roles";

// Layouts
import SaasLayout from "../layouts/SaasLayout";
import AdminLayout from "../layouts/AdminLayout";
import DirecteurLayout from "../layouts/DirecteurLayout";
import EnseignantLayout from "../layouts/EnseignantLayout";
import ParentLayout from "../layouts/parent/ParentLayout";

// SaaS
import TenantsList from "../pages/saas/TenantsList";
import TenantCreate from "../pages/saas/TenantCreate";
import AdminTenantList from "../pages/saas/AdminTenantList";

// Admin Tenant
import AdminTenantDashboard from "../pages/tenant/Dashboard";
import PersonnelPage from "../pages/admin/Personnel";
import AnneesPage from "../pages/admin/Annees";
import ClassesPage from "../pages/admin/Classes";
import MatieresPage from "../pages/admin/MatieresPage";
import ElevesPage from "../pages/admin/Eleves";
import BaremesPage from "../pages/admin/BaremesPage";
import BulletinsPage from "../pages/bulletins/BulletinsPage";
import CreateParentPage from "../pages/admin/CreateParentPage";

// Directeur
import DirecteurDashboard from "../pages/directeur/DirecteurDashboard";

// Enseignant
import EnseignantDashboard from "../pages/enseignant/Dashboard";
import MesClassesPage from "../pages/enseignant/MesClassesPage";
import ClasseElevesPage from "../pages/enseignant/ClasseElevesPage";
import SaisieNotes from "../pages/enseignant/SaisieNotes";
import BulletinElevePage from "../pages/enseignant/BulletinElevePage";

// Parent
import BulletinsParentPage from "../pages/parent/BulletinsParentPage";

// Auth
import ChangePasswordPage from "../pages/auth/ChangePasswordPage";
import ParentsPage from "../pages/directeur/ParentsPage";

export default function AppRoutes() {
  return (
    <Routes>

      {/* ================= PUBLIC ================= */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* ================= ADMIN SAAS ================= */}
      <Route element={<RequireAuth allowedRoles={[Roles.ADMIN_SAAS]} />}>
        <Route path="/saas" element={<SaasLayout />}>
          <Route index element={<Navigate to="tenants" replace />} />
          <Route path="tenants" element={<TenantsList />} />
          <Route path="tenants/create" element={<TenantCreate />} />
          <Route path="admins" element={<AdminTenantList />} />
        </Route>
      </Route>

      {/* ================= ADMIN TENANT ================= */}
      <Route element={<RequireAuth allowedRoles={[Roles.ADMIN_TENANT]} />}>
        <Route path="/tenant" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminTenantDashboard />} />
          <Route path="personnel" element={<PersonnelPage />} />
          <Route path="annees" element={<AnneesPage />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="matieres" element={<MatieresPage />} />
          <Route path="eleves" element={<ElevesPage />} />
          <Route path="baremes" element={<BaremesPage />} />
          <Route path="bulletins" element={<BulletinsPage />} />
          <Route path="parents" element={<CreateParentPage />} />
        </Route>
      </Route>

      {/* ================= DIRECTEUR ================= */}
      <Route element={<RequireAuth allowedRoles={[Roles.DIRECTEUR]} />}>
        <Route path="/directeur" element={<DirecteurLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<DirecteurDashboard />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="eleves" element={<ElevesPage />} />
          <Route path="matieres" element={<MatieresPage />} />
          <Route path="baremes" element={<BaremesPage />} />
          <Route path="parents" element={<ParentsPage />} />
        </Route>
      </Route>

      {/* ================= ENSEIGNANT ================= */}
      <Route element={<RequireAuth allowedRoles={[Roles.ENSEIGNANT]} />}>
        <Route path="/enseignant" element={<EnseignantLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<EnseignantDashboard />} />
          <Route path="classes" element={<MesClassesPage />} />
          <Route path="classes/:id/eleves" element={<ClasseElevesPage />} />
          <Route path="eleves/:eleveId/notes" element={<SaisieNotes />} />
          <Route path="eleves/:id/bulletin" element={<BulletinElevePage />} />
        </Route>
      </Route>

      {/* ================= PARENT ================= */}
      <Route element={<RequireAuth allowedRoles={[Roles.PARENT]} />}>
        <Route path="/parent" element={<ParentLayout />}>
          <Route index element={<Navigate to="bulletins" replace />} />

          <Route path="bulletins" element={<BulletinsParentPage />} />
          <Route path="change-password" element={<ChangePasswordPage />} />
        </Route>
      </Route>

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/unauthorized" replace />} />

    </Routes>
  );
}
