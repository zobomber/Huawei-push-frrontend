import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import WorkPage from "./pages/WorkPage";
import ModeratorPage from "./pages/ModeratorPage";

import TeacherDashboard from "./pages/TeacherDashboard";
import StudentDashboard from "./pages/StudentDashboard";

import TeacherLayout from "./layouts/TeacherLayout";
import StudentLayout from "./layouts/StudentLayout";

import ProtectedRoute from "./router/ProtectedRoute";
import RoleProtectedRoute from "./router/RoleProtectedRoute";
import RoleBasedRedirect from "./router/RoleBasedRedirect";

import AdminLayout from "./layouts/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route path="/" element={<RoleBasedRedirect />} />

        <Route
          path="/teacher"
          element={
            <RoleProtectedRoute roles={["Teacher"]}>
              <TeacherLayout>
                <TeacherDashboard />
              </TeacherLayout>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/student"
          element={
            <RoleProtectedRoute roles={["Student"]}>
              <StudentLayout />
            </RoleProtectedRoute>
          }
        >
          <Route index element={<StudentDashboard />} />
          <Route path="grades" element={<div>Оценки</div>} />
          <Route path="assignments" element={<div>Задания</div>} />
        </Route>

        <Route
          path="/moderator"
          element={
            <RoleProtectedRoute roles={["Moderator", "Admin"]}>
              <ModeratorPage />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/works"
          element={
            <ProtectedRoute>
              <WorkPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
