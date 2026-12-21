import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import CartDrawer from './features/food/CartDrawer';
import Toast from './components/Toast';
import CravelyLogo from './components/branding/CravelyLogo';
import { ProtectedRoute, PublicOnlyRoute } from './features/auth/RouteGuards';

const HomeFeedPage = lazy(() => import('./features/feed/HomeFeedPage'));
const CraveMapPage = lazy(() => import('./features/map/CraveMapPage'));
const CommunitiesPage = lazy(() => import('./features/communities/CommunitiesPage'));
const CommunityDetailPage = lazy(() => import('./features/communities/CommunityDetailPage'));
const ExplorePage = lazy(() => import('./features/explore/ExplorePage'));
const EventsPage = lazy(() => import('./features/events/EventsPage'));
const FoodOrderingPage = lazy(() => import('./features/food/FoodOrderingPage'));
const SmartPlannerPage = lazy(() => import('./features/planner/SmartPlannerPage'));
const OffersPage = lazy(() => import('./features/offers/OffersPage'));
const ProfilePage = lazy(() => import('./features/profile/ProfilePage'));

const LoginPage = lazy(() => import('./features/auth/LoginPage'));
const SignupPage = lazy(() => import('./features/auth/SignupPage'));
const VerifyEmailPage = lazy(() => import('./features/auth/VerifyEmailPage'));
const AuthCallbackPage = lazy(() => import('./features/auth/AuthCallbackPage'));
const ForgotPasswordPage = lazy(() => import('./features/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./features/auth/ResetPasswordPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function PageLoader() {
  return (
    <div className="flex min-h-[45vh] flex-col items-center justify-center gap-3">
      <div className="animate-pulse">
        <CravelyLogo size={44} showWordmark={false} />
      </div>
      <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-stone-700 shadow-sm ring-1 ring-orange-100">
        <span className="h-2 w-2 rounded-full bg-[#FF6B2B] animate-ping" />
        Loading Cravely...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <ScrollToTop />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Auth Routes */}
              <Route
                path="/login"
                element={
                  <PublicOnlyRoute>
                    <LoginPage />
                  </PublicOnlyRoute>
                }
              />
              <Route
                path="/signup"
                element={
                  <PublicOnlyRoute>
                    <SignupPage />
                  </PublicOnlyRoute>
                }
              />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
              <Route path="/auth/callback" element={<AuthCallbackPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />

              {/* Main Application Shell */}
              <Route
                path="/*"
                element={
                  <MainLayout>
                    <Suspense fallback={<PageLoader />}>
                      <Routes>
                        {/* Public Discovery Pages */}
                        <Route path="/" element={<HomeFeedPage />} />
                        <Route path="/explore" element={<ExplorePage />} />
                        <Route path="/communities" element={<CommunitiesPage />} />
                        <Route path="/communities/:id" element={<CommunityDetailPage />} />
                        <Route path="/offers" element={<OffersPage />} />

                        {/* Protected Authenticated Pages */}
                        <Route
                          path="/map"
                          element={
                            <ProtectedRoute>
                              <CraveMapPage />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path="/events"
                          element={
                            <ProtectedRoute>
                              <EventsPage />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path="/food"
                          element={
                            <ProtectedRoute>
                              <FoodOrderingPage />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path="/planner"
                          element={
                            <ProtectedRoute>
                              <SmartPlannerPage />
                            </ProtectedRoute>
                          }
                        />
                        <Route
                          path="/profile"
                          element={
                            <ProtectedRoute>
                              <ProfilePage />
                            </ProtectedRoute>
                          }
                        />
                      </Routes>
                    </Suspense>
                  </MainLayout>
                }
              />
            </Routes>
          </Suspense>
          <CartDrawer />
          <Toast />
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
