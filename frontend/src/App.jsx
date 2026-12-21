import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './layouts/MainLayout';
import CartDrawer from './features/food/CartDrawer';
import Toast from './components/Toast';
import CravelyLogo from './components/branding/CravelyLogo';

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
      <AppProvider>
        <ScrollToTop />
        <MainLayout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<HomeFeedPage />} />
              <Route path="/map" element={<CraveMapPage />} />
              <Route path="/communities" element={<CommunitiesPage />} />
              <Route path="/communities/:id" element={<CommunityDetailPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/food" element={<FoodOrderingPage />} />
              <Route path="/planner" element={<SmartPlannerPage />} />
              <Route path="/offers" element={<OffersPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Routes>
          </Suspense>
        </MainLayout>
        <CartDrawer />
        <Toast />
      </AppProvider>
    </BrowserRouter>
  );
}
