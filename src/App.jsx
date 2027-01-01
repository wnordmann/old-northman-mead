import { useEffect, lazy, Suspense } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Craft from './pages/Craft';
import Profiles from './pages/Profiles';
import Profile from './pages/Profile';
import Announcements from './pages/Announcements';
import AnnouncementDetail from './pages/AnnouncementDetail';

// Hidden image review page: dev-only, not linked anywhere. Lazy-loaded so it
// (and the images it globs) are excluded from production builds.
const Review = import.meta.env.DEV ? lazy(() => import('./pages/Review')) : null;

// Handles scroll-to-top on route changes and smooth hash-anchor scrolling
// (e.g. `/#fellowship` and `/#credo`) under HashRouter.
const ScrollManager = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const frame = requestAnimationFrame(() => {
          scrollToTarget();
        });
        return () => cancelAnimationFrame(frame);
      }
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollManager />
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
            <Route
              path="/review"
              element={
                <Suspense fallback={null}>
                  <Review />
                </Suspense>
              }
            />
          )}
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
