import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Pages
import LandingPage from './pages/LandingPage';
import AdminLogin from './pages/auth/AdminLogin';
import FacultyLogin from './pages/auth/FacultyLogin';
import StudentLogin from './pages/auth/StudentLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import RegisterStudent from './pages/admin/RegisterStudent';
import RegisterTeacher from './pages/admin/RegisterTeacher';
import TakeAttendance from './pages/admin/TakeAttendance';
import RemoveStudent from './pages/admin/RemoveStudent';
import RemoveFaculty from './pages/admin/RemoveFaculty';
import EditAttendance from './pages/admin/EditAttendance';
import Analytics from './pages/admin/Analytics';
import QRAttendance from './pages/admin/QRAttendance';
import FacultyDashboard from './pages/faculty/FacultyDashboard';
import FacultyTakeAttendance from './pages/faculty/FacultyTakeAttendance';
import FacultyQRAttendance from './pages/faculty/FacultyQRAttendance';
import FacultyEditAttendance from './pages/faculty/FacultyEditAttendance';
import FacultyAnalytics from './pages/faculty/FacultyAnalytics';
import StudentDashboard from './pages/student/StudentDashboard';

// Utils
import { getCurrentUser } from './utils/storage';
import ListStudents from './pages/admin/ListStudents';
import ListTeachers from './pages/admin/ListTeachers';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode; requiredRole: string }> = ({ 
  children, 
  requiredRole 
}) => {
  const user = getCurrentUser();
  
  if (!user || user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/faculty/login" element={<FacultyLogin />} />
          <Route path="/student/login" element={<StudentLogin />} />
          
          {/* Admin Protected Routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/register-student" element={
            <ProtectedRoute requiredRole="admin">
              <RegisterStudent />
            </ProtectedRoute>
          } />
          <Route path="/admin/register-teacher" element={
            <ProtectedRoute requiredRole="admin">
              <RegisterTeacher />
            </ProtectedRoute>
          } />
          <Route path="/admin/take-attendance" element={
            <ProtectedRoute requiredRole="admin">
              <TakeAttendance />
            </ProtectedRoute>
          } />
          <Route path="/admin/remove-student" element={
            <ProtectedRoute requiredRole="admin">
              <RemoveStudent />
            </ProtectedRoute>
          } />
          <Route path="/admin/remove-faculty" element={
            <ProtectedRoute requiredRole="admin">
              <RemoveFaculty />
            </ProtectedRoute>
          } />
          <Route path="/admin/edit-attendance" element={
            <ProtectedRoute requiredRole="admin">
              <EditAttendance />
            </ProtectedRoute>
          } />
          <Route path="/admin/analytics" element={
            <ProtectedRoute requiredRole="admin">
              <Analytics />
            </ProtectedRoute>
          } />
          <Route path="/admin/qr-attendance" element={
            <ProtectedRoute requiredRole="admin">
              <QRAttendance />
            </ProtectedRoute>
          } />
          <Route path="/admin/list-students" element={
            <ProtectedRoute requiredRole="admin">
              <ListStudents />
            </ProtectedRoute>
          } />
          <Route path="/admin/list-teachers" element={
            <ProtectedRoute requiredRole="admin">
              <ListTeachers />
            </ProtectedRoute>
          } />
          
          {/* Faculty Protected Routes */}
          <Route path="/faculty/dashboard" element={
            <ProtectedRoute requiredRole="faculty">
              <FacultyDashboard />
            </ProtectedRoute>
          } />
          <Route path="/faculty/take-attendance" element={
            <ProtectedRoute requiredRole="faculty">
              <FacultyTakeAttendance />
            </ProtectedRoute>
          } />
          <Route path="/faculty/qr-attendance" element={
            <ProtectedRoute requiredRole="faculty">
              <FacultyQRAttendance />
            </ProtectedRoute>
          } />
          <Route path="/faculty/edit-attendance" element={
            <ProtectedRoute requiredRole="faculty">
              <FacultyEditAttendance />
            </ProtectedRoute>
          } />
          <Route path="/faculty/analytics" element={
            <ProtectedRoute requiredRole="faculty">
              <FacultyAnalytics />
            </ProtectedRoute>
          } />
          
          {/* Student Protected Routes */}
          <Route path="/student/dashboard" element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          } />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
      
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
          },
        }}
      />
    </>
  );
}

export default App;
