import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';

// Public Pages
import Home from '../pages/public/Home/Home';
import Login from '../pages/public/Login/Login';
import Register from '../pages/public/Register/Register';
import NotFound from '../pages/public/NotFound/NotFound';
import ComponentDemo from '../pages/public/ComponentDemo/ComponentDemo';
import ForgotPassword from '../pages/public/ForgotPassword/ForgotPassword';
import GoogleCallback from '../pages/public/GoogleCallback/GoogleCallback';

// Recruiter Pages
import Dashboard from '../pages/recruiter/Dashboard/Dashboard';
import JobDescription from '../pages/recruiter/JobDescription/JobDescription';
import Jobs from '../pages/recruiter/Jobs/Jobs';
import CandidateRanking from '../pages/recruiter/CandidateRanking/CandidateRanking';
import Notifications from '../pages/recruiter/Notifications/Notifications';
import Search from '../pages/recruiter/Search/Search';
import RecruiterProfile from '../pages/recruiter/RecruiterProfile/RecruiterProfile';

// Candidate Pages
import ResumeAnalysis from '../pages/candidate/ResumeAnalysis/ResumeAnalysis';
import CandidateProfile from '../pages/candidate/CandidateProfile/CandidateProfile';
import UserProfile from '../pages/candidate/UserProfile/UserProfile';
import MyProfile from '../pages/candidate/MyProfile/MyProfile';

// Recruiter Comparison
import CandidateComparison from '../pages/recruiter/CandidateComparison/CandidateComparison';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard/AdminDashboard';
import AdminSettings from '../pages/admin/Settings/Settings';

// Recruiter Settings
import RecruiterSettings from '../pages/recruiter/Settings/Settings';

/**
 * Application Routes
 * Centralized routing configuration with protected routes
 */
function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } 
      />
      <Route 
        path="/register" 
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } 
      />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/auth/google/callback" element={<GoogleCallback />} />
      <Route path="/demo" element={<ComponentDemo />} />

      {/* Recruiter Routes - Protected */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/recruiter-profile" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterProfile />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/job-description" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <JobDescription />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/jobs" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <Jobs />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/candidate-ranking" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <CandidateRanking />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/notifications" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <Notifications />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/search" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <Search />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/settings" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <RecruiterSettings />
          </ProtectedRoute>
        } 
      />

      {/* Candidate Routes - Protected */}
      <Route 
        path="/resume-analysis" 
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <ResumeAnalysis />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/my-profile" 
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <MyProfile />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/candidate-profile" 
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <CandidateProfile />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/resume-comparison" 
        element={
          <ProtectedRoute allowedRoles={['recruiter']}>
            <CandidateComparison />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute allowedRoles={['candidate']}>
            <UserProfile />
          </ProtectedRoute>
        } 
      />

      {/* Admin Routes - Protected */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/settings" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminSettings />
          </ProtectedRoute>
        } 
      />

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
