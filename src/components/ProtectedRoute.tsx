import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) return null; // Ou um spinner de carregamento

  if (!user) {
    return <Navigate to="/auth" />;
  }

  return <>{children}</>;
};