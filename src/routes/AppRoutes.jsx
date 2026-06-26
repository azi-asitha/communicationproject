import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import DashboardLayout from '../layouts/DashboardLayout';

// Pages
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import StudentManagement from '../pages/admin/StudentManagement';
import BatchManagement from '../pages/admin/BatchManagement';
import TrainerManagement from '../pages/admin/TrainerManagement';
import AttendanceManagement from '../pages/admin/AttendanceManagement';
import PlacementManagement from '../pages/admin/PlacementManagement';

// Trainer Pages
import TrainerDashboard from '../pages/trainer/TrainerDashboard';

// Student Pages
import StudentDashboard from '../pages/student/StudentDashboard';
import StudentProfile from '../pages/student/StudentProfile';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Root redirect */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* ADMIN DASHBOARDS */}
      <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
        <Route 
          path="/admin" 
          element={
            <DashboardLayout>
              <AdminDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/admin/students" 
          element={
            <DashboardLayout>
              <StudentManagement />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/admin/batches" 
          element={
            <DashboardLayout>
              <BatchManagement />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/admin/trainers" 
          element={
            <DashboardLayout>
              <TrainerManagement />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/admin/attendance" 
          element={
            <DashboardLayout>
              <AttendanceManagement />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/admin/placement" 
          element={
            <DashboardLayout>
              <PlacementManagement />
            </DashboardLayout>
          } 
        />
      </Route>

      {/* TRAINER DASHBOARDS */}
      <Route element={<ProtectedRoute allowedRoles={['Aptitude Trainer', 'Communication Trainer', 'Technical Trainer']} />}>
        <Route 
          path="/trainer" 
          element={
            <DashboardLayout>
              <TrainerDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/trainer/attendance" 
          element={
            <DashboardLayout>
              <TrainerDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/trainer/scores" 
          element={
            <DashboardLayout>
              <TrainerDashboard />
            </DashboardLayout>
          } 
        />
      </Route>

      {/* STUDENT DASHBOARDS */}
      <Route element={<ProtectedRoute allowedRoles={['Student']} />}>
        <Route 
          path="/student" 
          element={
            <DashboardLayout>
              <StudentDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/student/profile" 
          element={
            <DashboardLayout>
              <StudentProfile />
            </DashboardLayout>
          } 
        />
      </Route>

      {/* Catch-all 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
