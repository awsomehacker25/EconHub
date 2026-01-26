import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import Resources from './pages/Resources';
import Community from './pages/Community';
import Login from './pages/Login';
import AdminSeedDB from './pages/AdminSeedDB';
import AdminDashboard from './pages/AdminDashboard';
import AdminResources from './pages/AdminResources';
import AdminSeedResources from './pages/AdminSeedResources';
import APMacro from './pages/APMacro';
import APMicro from './pages/APMicro';
import Schedule from './pages/Schedule';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/admin/seed" element={<AdminSeedDB />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/resources" element={<AdminResources />} />
      <Route path="/admin/seed-resources" element={<AdminSeedResources />} />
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
  );
}