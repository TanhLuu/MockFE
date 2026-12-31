// src/routes/AppRoutes.tsx
import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";

import PrivateRoute from "./PrivateRoute";
import ChakraLayout from "../layouts/ChakraLayout";
import DashboardLayoutChakra from "../layouts/DashboardLayoutChakra";

const HomePage = lazy(() => import("../pages/HomePage"));
const LoginPage = lazy(() => import("../features/auth/pages/LoginPageChakra"));
const ForgotPasswordPage = lazy(() => import("../features/auth/pages/ForgotPasswordPageChakra"));
const ResetPasswordPage = lazy(() => import("../features/auth/pages/ResetPasswordPageChakra"));
const DashboardPage = lazy(() => import("../features/dashboard/pages/DashboardChakra"));
const UserManagementPage = lazy(() => import("../features/user/pages/UserManagementPageChakra"));
const CreateUserPage = lazy(() => import("../features/user/pages/CreateUserChakra"));
const UpdateUserPage = lazy(() => import("../features/user/pages/UpdateUserProfileChakra"));
const ProfilePage = lazy(() => import("../features/user/pages/ProfilePageChakra"));
const RoleManagementPage = lazy(() => import("../features/role/pages/RoleManagementPageChakra"));
const CreateRolePage = lazy(() => import("../features/role/pages/CreateRolePageChakra"));
const UpdateRolePage = lazy(() => import("../features/role/pages/UpdateRolePageChakra"));
const MedicalRecordsPage = lazy(
  () => import("../features/patient/pages/PatientMedicalRecordPageChakra")
);
const TestOrdersPage = lazy(() => import("../features/patient/pages/TestOrdersPage"));
const FlaggingSetsPage = lazy(
  () => import("../features/flagging/pages/FlaggingSetManagementPage")
);

const AuthPages: React.FC = () => (
  <ChakraLayout>
    <Suspense fallback={null}>
      <Outlet />
    </Suspense>
  </ChakraLayout>
);

const SignedInPages: React.FC = () => (
  <PrivateRoute>
    <ChakraLayout>
      <DashboardLayoutChakra>
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </DashboardLayoutChakra>
    </ChakraLayout>
  </PrivateRoute>
);

const AppRoutes: React.FC = () => (
  <Routes>
    {/* The home page is styled without Chakra. */}
    <Route
      path="/"
      element={
        <Suspense fallback={null}>
          <HomePage />
        </Suspense>
      }
    />

    <Route element={<AuthPages />}>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
    </Route>

    <Route element={<SignedInPages />}>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/UserManagement" element={<UserManagementPage />} />
      <Route path="/CreateUser" element={<CreateUserPage />} />
      <Route path="/UpdateUserProfile/:id" element={<UpdateUserPage />} />
      <Route path="/Profile" element={<ProfilePage />} />
      <Route path="/RoleManagement" element={<RoleManagementPage />} />
      <Route path="/CreateRole" element={<CreateRolePage />} />
      <Route path="/UpdateRole/:roleCode" element={<UpdateRolePage />} />
      <Route path="/PatientMedicalRecords" element={<MedicalRecordsPage />} />
      <Route path="/TestOrders" element={<TestOrdersPage />} />
      <Route path="/FlaggingSets" element={<FlaggingSetsPage />} />
    </Route>

    <Route path="*" element={<Navigate to="/dashboard" replace />} />
  </Routes>
);

export default AppRoutes;
