import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Resources from './pages/Resources';
import Community from './pages/Community';
import Login from './pages/Login';
import AdminSeedCourses from './pages/AdminSeedCourses';
import AdminCourses from './pages/AdminCourses';
import AdminResources from './pages/AdminResources';
import AdminSeedResources from './pages/AdminSeedResources';
import AdminSessions from './pages/AdminSessions';
import AdminSeedSessions from './pages/AdminSeedSessions';
import AdminSessionRequests from './pages/AdminSessionRequests';
import AdminKPIs from './pages/AdminKPIs';
import APMacro from './pages/APMacro';
import APMicro from './pages/APMicro';
import Schedule from './pages/Schedule';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import Chatbot from './components/Chatbot/Chatbot';

export default function App() {
  return (
    <>
      <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/admin/seed-courses"
        element={
          <AdminRoute>
            <AdminSeedCourses />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/kpis"
        element={
          <AdminRoute>
            <AdminKPIs />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/courses"
        element={
          <AdminRoute>
            <AdminCourses />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/resources"
        element={
          <AdminRoute>
            <AdminResources />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/seed-resources"
        element={
          <AdminRoute>
            <AdminSeedResources />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/sessions"
        element={
          <AdminRoute>
            <AdminSessions />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/seed-sessions"
        element={
          <AdminRoute>
            <AdminSeedSessions />
          </AdminRoute>
        }
      />
      <Route
        path="/admin/session-requests"
        element={
          <AdminRoute>
            <AdminSessionRequests />
          </AdminRoute>
        }
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      />
      <Route
        path="/courses"
        element={
          <ProtectedRoute>
            <Courses />
          </ProtectedRoute>
        }
      />
      <Route
        path="/course/:courseId"
        element={
          <ProtectedRoute>
            <CourseDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resources"
        element={
          <ProtectedRoute>
            <Resources />
          </ProtectedRoute>
        }
      />
      <Route
        path="/community"
        element={
          <ProtectedRoute>
            <Community />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ap-macro"
        element={
          <ProtectedRoute>
            <APMacro />
          </ProtectedRoute>
        }
      />
      <Route
        path="/ap-micro"
        element={
          <ProtectedRoute>
            <APMicro />
          </ProtectedRoute>
        }
      />
      <Route
        path="/schedule"
        element={
          <ProtectedRoute>
            <Schedule />
          </ProtectedRoute>
        }
      />
      </Routes>
      <Chatbot />
    </>
  );
}