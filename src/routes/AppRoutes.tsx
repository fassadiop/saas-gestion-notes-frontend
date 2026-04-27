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
import ParentDashboardPage from "../pages/parent/src/pages/parent/ParentDashboardPage";

// Auth
import ChangePasswordPage from "../pages/auth/ChangePasswordPage";
import ParentsPage from "../pages/directeur/ParentsPage";
import DirecteurBulletins from "../pages/directeur/DirecteurBulletins";
import InspectionsPage from "../pages/saas/InspectionsPage";
import AcademiesPage from "../pages/saas/AcademiesPage";
import TrimestresPage from "../pages/saas/TrimestresPage";
import InscriptionListPage from "../features/inscription/pages/InscriptionListPage";
import InscriptionCreatePage from "../features/inscription/pages/InscriptionCreatePage";
import InscriptionDetailPage from "../features/inscription/pages/InscriptionDetailPage";
import InscriptionEditPage from "../features/inscription/pages/InscriptionEditPage";
import ParametresEcole from "../pages/admin/ParametresEcole";
import VerifyBulletin from "../pages/public/VerifyBulletin";
import DirecteurDocumentsPage from "../modules/documents/pages/DirecteurDocumentsPage";
import ParentDocumentsPage from "../modules/documents/pages/ParentDocumentsPage";
import DashboardIEF from "../features/dashboard/pages/DashboardIEF";
import UsersPage from "../pages/saas/UsersPage";
import CreateUserPage from "../pages/saas/CreateUserPage";
import UserScopesPage from "../pages/saas/UserScopesPage";
import IEFLayout from "../layouts/IEFLayout";
import DashboardAcademie from "../pages/academie/DashboardAcademie";
import AcademieLayout from "../layouts/AcademieLayout";
import NationalLayout from "../layouts/NationalLayout";
import AcademieDataTable from "../pages/academie/components/AcademieDataTable";
import DashboardNational from "../pages/academie/DashboardNational";

export default function AppRoutes() {
  return (
    <Routes>

      {/* ================= PUBLIC ================= */}
      <Route path="/verify/bulletin/:token" element={<VerifyBulletin />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      // ================= ADMIN SAAS =================
      <Route element={<RequireAuth allowedRoles={[Roles.ADMIN_SAAS]} />}>
        <Route path="/saas" element={<SaasLayout />}>
          <Route index element={<Navigate to="tenants" replace />} />

          <Route path="tenants" element={<TenantsList />} />
          <Route path="tenants/create" element={<TenantCreate />} />
          <Route path="admins" element={<AdminTenantList />} />

          <Route path="academies" element={<AcademiesPage />} />
          <Route path="inspections" element={<InspectionsPage />} />

          {/* 🔥 NOUVEAU */}
          <Route path="users" element={<UsersPage />} />
          <Route path="users/create" element={<CreateUserPage />} />
          <Route path="scopes" element={<UserScopesPage />} />
        </Route>
      </Route>

        // ================= ADMIN NATIONAL =================
      <Route element={<RequireAuth allowedRoles={[Roles.ADMIN_NATIONAL]} />}>
        <Route path="/national" element={<NationalLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<DashboardNational />} />
          <Route path="academies" element={<AcademieDataTable />} />
          <Route path="stats" element={<div>Stats nationales</div>} />
          <Route path="anomalies" element={<div>Anomalies</div>} />
        </Route>
      </Route>
      
      // ================= ADMIN ACADEMIE =================
      <Route element={<RequireAuth allowedRoles={[Roles.ADMIN_ACADEMIE]} />}>
        <Route path="/academie" element={<AcademieLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<DashboardAcademie />} />
        </Route>
      </Route>


      // ================= ADMIN IEF =================
      <Route element={<RequireAuth allowedRoles={[Roles.ADMIN_IEF]} />}>
        <Route path="/ief" element={<IEFLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<DashboardIEF />} />
        </Route>
      </Route>


      // ================= ADMIN TENANT =================
      <Route element={<RequireAuth allowedRoles={[Roles.ADMIN_TENANT]} />}>
        <Route path="/tenant" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminTenantDashboard />} />
          <Route path="personnel" element={<PersonnelPage />} />
          <Route path="annees" element={<AnneesPage />} />
          <Route path="trimestres" element={<TrimestresPage />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="matieres" element={<MatieresPage />} />
          <Route path="eleves" element={<ElevesPage />} />
          <Route path="baremes" element={<BaremesPage />} />
          <Route path="bulletins" element={<DirecteurBulletins />} />
          <Route path="parents" element={<CreateParentPage />} />
        </Route>
      </Route>

      {/* ================= DIRECTEUR ================= */}
      <Route element={<RequireAuth allowedRoles={[Roles.DIRECTEUR]} />}>
        <Route path="/directeur" element={<DirecteurLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<DirecteurDashboard />} />
          <Route path="inscriptions" element={<InscriptionListPage />} />
          <Route path="inscriptions/new" element={<InscriptionCreatePage />} />
          <Route path="inscriptions/:id" element={<InscriptionDetailPage />} />
          <Route path="inscriptions/:id/edit" element={<InscriptionEditPage />} />
          <Route path="bulletins" element={<DirecteurBulletins />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="eleves" element={<ElevesPage />} />
          <Route path="matieres" element={<MatieresPage />} />
          <Route path="baremes" element={<BaremesPage />} />
          <Route path="parents" element={<ParentsPage />} />
          <Route path="parametres-ecole" element={<ParametresEcole />} />
          <Route path="documents" element={<DirecteurDocumentsPage />} />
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
          <Route path="documents" element={<ParentDocumentsPage />} />
          <Route path="dashboard" element={<ParentDashboardPage />} />
          <Route path="bulletins" element={<BulletinsParentPage />} />
          <Route path="change-password" element={<ChangePasswordPage />} />
        </Route>
      </Route>

      {/* ================= FALLBACK ================= */}
      <Route path="*" element={<Navigate to="/unauthorized" replace />} />

    </Routes>
  );
}
