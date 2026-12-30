import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Acting from './pages/Acting';
import Achievements from './pages/Achievements';
import Media from './pages/Media';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const routes = [
  ['/', Home], ['/about', About], ['/portfolio', Portfolio], ['/acting', Acting],
  ['/achievements', Achievements], ['/media', Media], ['/contact', Contact], ['*', NotFound],
] as const;

export default function App() {
  const location = useLocation();
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>Skip to content</a>
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/fashion" element={<Navigate to="/about" replace />} />
            {routes.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
          </Routes>
          <Footer />
        </PageTransition>
      </AnimatePresence>
      <ScrollToTop />
    </MotionConfig>
  );
}
