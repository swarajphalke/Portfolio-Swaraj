import { lazy, Suspense, useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import AmbientBackground from "./components/AmbientBackground";
import ScrollProgress from "./components/ScrollProgress";

const Github = lazy(() => import("./components/Github/Github"));
const Certifications = lazy(() => import("./pages/Certifications"));
const PortfolioAssistant = lazy(() =>
  import("./components/Assistant/PortfolioAssistant")
);

// Handles smooth scrolling to sections across routes and scrolling to top on real page changes
const ScrollManager = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const prevPathnameRef = useRef(location.pathname);

  useEffect(() => {
    const scrollTo = location.state?.scrollTo;
    const pathnameChanged = prevPathnameRef.current !== location.pathname;
    prevPathnameRef.current = location.pathname;

    if (scrollTo && location.pathname === "/") {
      let cancelled = false;
      let attempts = 0;

      const tryScroll = () => {
        if (cancelled) return;
        const section = document.getElementById(scrollTo);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
          navigate(location.pathname, { replace: true, state: null });
          return;
        }
        if (attempts < 15) {
          attempts += 1;
          requestAnimationFrame(tryScroll);
        }
      };

      const frame = requestAnimationFrame(tryScroll);
      return () => {
        cancelled = true;
        cancelAnimationFrame(frame);
      };
    }

    if (pathnameChanged) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.state, navigate]);

  return null;
};

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center pt-24">
    <div
      className="w-10 h-10 rounded-full border-4 border-blue-500/25 border-t-blue-500 animate-spin"
      role="status"
      aria-label="Loading page"
    />
  </div>
);

const NotFound = () => (
  <main className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 pt-28 relative z-10">
    <span className="section-eyebrow px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 mb-4">
      Error {"//"} 404
    </span>
    <h1 className="font-display text-7xl sm:text-8xl font-bold text-gradient">
      404
    </h1>
    <p className="text-xl text-slate-900 dark:text-slate-100 mt-4 font-display">
      Page not found
    </p>
    <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-md">
      The page you are looking for does not exist or may have been moved.
    </p>
    <Link
      to="/"
      className="mt-8 inline-flex items-center gap-2 text-white py-3 px-8 rounded-full font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-[0_0_28px_rgba(59,130,246,0.4)] transition-all duration-300"
    >
      Back to Home
    </Link>
  </main>
);

const Home = () => (
  <main>
    <About />
    <Skills />
    <Experience />
    <Work />
    <Education />
    <Suspense fallback={<div className="h-48" aria-hidden="true" />}>
      <Github />
    </Suspense>
    <Contact />
  </main>
);

const App = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen relative overflow-x-clip text-slate-900 dark:text-slate-100">
        <ScrollProgress />
        <AmbientBackground />

        <Router>
          <ScrollManager />
          <Navbar />
          <div className="relative z-10">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/certifications" element={<Certifications />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
          <Suspense fallback={null}>
            <PortfolioAssistant />
          </Suspense>
        </Router>
      </div>
    </ThemeProvider>
  );
};

export default App;
