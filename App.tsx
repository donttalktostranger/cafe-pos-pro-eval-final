
import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { POSProvider } from './context/POSContext';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import { UserRole } from './types';

const AppContent: React.FC = () => {
  const { currentUser } = useAuth();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <POSProvider>
      <div className="min-h-screen bg-brand-cream text-brand-text">
        {currentUser.role === UserRole.Admin ? <AdminDashboard /> : <Dashboard />}
      </div>
    </POSProvider>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
