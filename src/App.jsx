import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Craft from './pages/Craft';
import Profiles from './pages/Profiles';
import Profile from './pages/Profile';
import Announcements from './pages/Announcements';
import AnnouncementDetail from './pages/AnnouncementDetail';
import { lazy, Suspense } from 'react';

// Hidden image review page: dev-only, not linked anywhere. Lazy-loaded so it
// (and the images it globs) are excluded from production builds.
const Review = import.meta.env.DEV ? lazy(() => import('./pages/Review')) : null;

// Helper component that automatically resets window scroll position on route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/craft" element={<Craft />} />
          <Route path="/profiles" element={<Profiles />} />
          <Route path="/profile/:flavor" element={<Profile />} />
          <Route path="/announcements" element={<Announcements view="overview" />} />
          <Route path="/announcements/upcoming" element={<Announcements view="upcoming" />} />
          <Route path="/announcements/past" element={<Announcements view="past" />} />
          <Route path="/announcements/:id" element={<AnnouncementDetail />} />
          {Review && (
            <Route path="/review" element={<Suspense fallback={null}><Review /></Suspense>} />
          )}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
