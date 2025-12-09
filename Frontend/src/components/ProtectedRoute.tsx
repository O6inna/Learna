import { Navigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}
interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  requireTeacher?: boolean; // <- add this
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requireAdmin = false,
  requireTeacher = false
}) => {
  const { user, isLoading } = useAuth();
console.log('=== ProtectedRoute Debug ===');
  console.log('User:', user);
  console.log('User role:', user?.role);
  console.log('User role type:', typeof user?.role);
  console.log('Require teacher:', requireTeacher);
  console.log('Role check result:', user?.role !== 'teacher');
  console.log('===========================');
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/courses" replace />;
  }
  if (requireTeacher && user.role !== 'teacher') {
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
};