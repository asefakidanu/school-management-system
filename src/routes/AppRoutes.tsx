
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Authentication pages
import LoginPage from "../features/auth/pages/LoginPage";
import RegisterPage from "../features/auth/pages/RegisterPage";
import ForgotPasswordPage from "../features/auth/pages/ForgotPasswordPage";

// Route protection
import ProtectedRoute from "./ProtectedRoute";

// Admin layout and pages
import AdminLayout from "../features/admin/layouts/AdminLayout";
import AdminDashboardPage from "../features/admin/pages/AdminDashboardPage";
import StudentsPage from "../features/admin/pages/StudentsPage";
import TeachersPage from "../features/admin/pages/TeachersPage";
import FamiliesPage from "../features/admin/pages/FamiliesPage";
import AcademicPage from "../features/admin/pages/AcademicPage";
import AttendancePage from "../features/admin/pages/AttendancePage";
import ExaminationsPage from "../features/admin/pages/ExaminationsPage";
import ExamMarksPage from "../features/admin/pages/ExamMarksPage";
import ResultsPage from "../features/admin/pages/ResultsPage";
import TimetablePage from "../features/admin/pages/TimetablePage";
import ReportsPage from "../features/admin/pages/ReportsPage";
import SettingsPage from "../features/admin/pages/SettingsPage";
import FeesPaymentsPage from "../features/admin/pages/FeesPaymentsPage";

// Unauthorized page
function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-6 text-center">
      <h1 className="text-4xl font-bold text-red-600">
        Access Denied
      </h1>

      <p className="mt-3 text-gray-600">
        You don't have permission to access this page.
      </p>

      <button
        onClick={() => window.location.href = "/login"}
        className="mt-6 rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
      >
        Back to Login
      </button>
    </div>
  );
}

// Temporary dashboards until we build their actual pages
function DashboardPlaceholder({ role }: { role: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-3xl font-bold">
        {role} Dashboard
      </h1>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage />}
        />

        {/* ================= GENERAL ROUTES ================= */}

        <Route
          path="/unauthorized"
          element={<UnauthorizedPage />}
        />

        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout>
                <AdminDashboardPage />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/students"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminLayout>
                <StudentsPage />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
  path="/admin/teachers"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <TeachersPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/families"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <FamiliesPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/academics"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <AcademicPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/attendance"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <AttendancePage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/examinations"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <ExaminationsPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/exam-marks"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <ExamMarksPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/results"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <ResultsPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/timetable"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <TimetablePage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/reports"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <ReportsPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/settings"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <SettingsPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/fees-payments"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminLayout>
        <FeesPaymentsPage />
      </AdminLayout>
    </ProtectedRoute>
  }
/>

        {/* ================= TEACHER ROUTES ================= */}

        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute allowedRoles={["teacher"]}>
              <DashboardPlaceholder role="Teacher" />
            </ProtectedRoute>
          }
        />

        {/* ================= STUDENT ROUTES ================= */}

        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <DashboardPlaceholder role="Student" />
            </ProtectedRoute>
          }
        />

        {/* ================= FAMILY ROUTES ================= */}

        <Route
          path="/family/dashboard"
          element={
            <ProtectedRoute allowedRoles={["family"]}>
              <DashboardPlaceholder role="Family" />
            </ProtectedRoute>
          }
        />

        {/* ================= UNKNOWN ROUTES ================= */}

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
