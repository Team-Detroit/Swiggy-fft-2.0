import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import CravelyLogo from '../../components/branding/CravelyLogo';

function AuthGateLoader() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
      <div className="animate-pulse">
        <CravelyLogo size={42} showWordmark={false} />
      </div>
      <p className="text-xs font-bold text-stone-500">Checking your Cravely session...</p>
    </div>
  );
}

/**
 * Protects authenticated routes. Unverified or logged-out users
 * are redirected to /login (or /verify-email if logged in but unverified).
 */
export function ProtectedRoute({ children }) {
  const { loading, session, user, isVerified, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) return <AuthGateLoader />;

  if (session && user && !isVerified) {
    return <Navigate to="/verify-email" state={{ email: user.email }} replace />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

/**
 * Prevents already authenticated & verified users from visiting login/signup pages.
 */
export function PublicOnlyRoute({ children }) {
  const { loading, isAuthenticated } = useAuth();

  if (loading) return <AuthGateLoader />;

  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  return children;
}
