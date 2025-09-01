import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Components
import Header from './components/common/Header';
import Sidebar from './components/common/Sidebar';
import LoadingSpinner from './components/common/LoadingSpinner';

// Auth Components
import Login from './components/auth/Login';
import Register from './components/auth/Register';

// Admin Components  
import AdminDashboard from './components/admin/Dashboard';
import UserManagement from './components/admin/UserManagement';
import StoreManagement from './components/admin/StoreManagement';

// User Components
import StoreList from './components/user/StoreList';

// Store Owner Components
import StoreDashboard from './components/store/StoreDashboard';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return (
      <div className="container-fluid p-4">
        <div className="alert alert-danger">
          <h4>Access Denied</h4>
          <p>You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  return children;
};

// Layout Component
const Layout = ({ children }) => {
  const { user } = useAuth();
  
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="d-flex flex-grow-1">
        {user && <Sidebar />}
        <main className={`flex-grow-1 ${user ? '' : 'w-100'}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

// Main App Component
const AppContent = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/login" 
            element={!user ? <Login /> : <Navigate to={getDefaultRoute(user.role)} replace />} 
          />
          <Route 
            path="/register" 
            element={!user ? <Register /> : <Navigate to={getDefaultRoute(user.role)} replace />} 
          />

          {/* Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <UserManagement />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/stores" 
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <StoreManagement />
              </ProtectedRoute>
            } 
          />

          {/* User Routes */}
          <Route 
            path="/user/stores" 
            element={
              <ProtectedRoute allowedRoles={['user']}>
                <StoreList />
              </ProtectedRoute>
            } 
          />

          {/* Store Owner Routes */}
          <Route 
            path="/store/dashboard" 
            element={
              <ProtectedRoute allowedRoles={['store_owner']}>
                <StoreDashboard />
              </ProtectedRoute>
            } 
          />

          {/* Default Route */}
          <Route 
            path="/" 
            element={
              user ? (
                <Navigate to={getDefaultRoute(user.role)} replace />
              ) : (
                <Navigate to="/login" replace />
              )
            } 
          />

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

// Helper function to get default route based on role
const getDefaultRoute = (role) => {
  switch (role) {
    case 'admin':
      return '/admin/dashboard';
    case 'user':
      return '/user/stores';
    case 'store_owner':
      return '/store/dashboard';
    default:
      return '/login';
  }
};

// Main App with Auth Provider
const App = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
