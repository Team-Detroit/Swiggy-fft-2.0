import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import CartDrawer from './features/food/CartDrawer';
import Toast from './components/Toast';
import CravelyLogo from './components/branding/CravelyLogo';
import { ProtectedRoute, PublicOnlyRoute } from './features/auth/RouteGuards';

const LandingPage = lazy(() => import('./features/landing/LandingPage'));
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
const PaymentSummaryPage = lazy(() => import('./features/payments/PaymentSummaryPage'));
const MobilePayConfirmPage = lazy(() => import('./features/payments/MobilePayConfirmPage'));
const PickupStatusPage = lazy(() => import('./features/pickup/PickupStatusPage'));
const StaffPickupVerificationPage = lazy(() => import('./features/pickup/StaffPickupVerificationPage'));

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
              {/* Public Marketing Landing Page */}
              <Route path="/" element={<LandingPage />} />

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
              <Route path="/pay-confirm/:orderRef" element={<MobilePayConfirmPage />} />

              {/* Authenticated Application Dashboard (/app/*) */}
              <Route
                path="/app/*"
                element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Suspense fallback={<PageLoader />}>
                        <Routes>
                          <Route index element={<HomeFeedPage />} />
                          <Route path="cravemap" element={<CraveMapPage />} />
                          <Route path="map" element={<Navigate to="/app/cravemap" replace />} />
                          <Route path="communities" element={<CommunitiesPage />} />
                          <Route path="communities/:id" element={<CommunityDetailPage />} />
                          <Route path="explore" element={<ExplorePage />} />
                          <Route path="events" element={<EventsPage />} />
                          <Route path="food" element={<FoodOrderingPage />} />
                          <Route path="planner" element={<SmartPlannerPage />} />
                          <Route path="offers" element={<OffersPage />} />
                          <Route path="profile" element={<ProfilePage />} />
                          <Route path="orders/:orderRef/pay" element={<PaymentSummaryPage />} />
                          <Route path="orders/:orderRef/pickup" element={<PickupStatusPage />} />
                          <Route path="staff/pickup" element={<StaffPickupVerificationPage />} />
                        </Routes>
                      </Suspense>
                    </MainLayout>
                  </ProtectedRoute>
                }
              />

              {/* Helpful legacy redirects */}
              <Route path="/map" element={<Navigate to="/app/cravemap" replace />} />
              <Route path="/communities" element={<Navigate to="/app/communities" replace />} />
              <Route path="/explore" element={<Navigate to="/app/explore" replace />} />
              <Route path="/events" element={<Navigate to="/app/events" replace />} />
              <Route path="/food" element={<Navigate to="/app/food" replace />} />
              <Route path="/planner" element={<Navigate to="/app/planner" replace />} />
              <Route path="/offers" element={<Navigate to="/app/offers" replace />} />
              <Route path="/profile" element={<Navigate to="/app/profile" replace />} />
            </Routes>
          </Suspense>
          <CartDrawer />
          <Toast />
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
