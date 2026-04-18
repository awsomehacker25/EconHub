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
import APMacro from './pages/APMacro';
import APMicro from './pages/APMicro';
import Schedule from './pages/Schedule';
import ProtectedRoute from './components/ProtectedRoute';
import Chatbot from './components/Chatbot/Chatbot';

export default function App() {
  return (
    <>
      <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/admin/seed-courses" element={<AdminSeedCourses />} />
      <Route path="/admin/courses" element={<AdminCourses />} />
      <Route path="/admin/resources" element={<AdminResources />} />
      <Route path="/admin/seed-resources" element={<AdminSeedResources />} />
      <Route path="/admin/sessions" element={<AdminSessions />} />
      <Route path="/admin/seed-sessions" element={<AdminSeedSessions />} />
      <Route path="/admin/session-requests" element={<AdminSessionRequests />} />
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