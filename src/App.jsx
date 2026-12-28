import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Github from "./components/Github/Github";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import AmbientBackground from "./components/AmbientBackground";
import ScrollProgress from "./components/ScrollProgress";

const Certifications = lazy(() => import("./pages/Certifications"));

// Handles smooth scrolling to sections across routes and scrolling to top on page change
const ScrollManager = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const scrollTo = location.state?.scrollTo;

    if (scrollTo && location.pathname === "/") {
      const scrollToSection = () => {
        const section = document.getElementById(scrollTo);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      };

      const frame = requestAnimationFrame(scrollToSection);
      navigate(location.pathname, { replace: true, state: null });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname, location.state, navigate]);

  return null;
};

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center pt-24">
    <div
      className="w-10 h-10 rounded-full border-4 border-cyan-500/25 border-t-cyan-400 animate-spin"
      role="status"
      aria-label="Loading page"
    />
  </div>
);

const NotFound = () => (
  <main className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 pt-28 relative z-10">
    <span className="section-eyebrow px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 mb-4">
      Error // 404
    </span>
    <h1 className="font-display text-7xl sm:text-8xl font-bold text-gradient">
      404
    </h1>
    <p className="text-xl text-slate-100 mt-4 font-display">Page not found</p>
    <p className="text-slate-400 mt-2 max-w-md">
      The page you are looking for does not exist or may have been moved.
    </p>
    <Link
      to="/"
      className="mt-8 inline-flex items-center gap-2 text-slate-950 py-3 px-8 rounded-full font-semibold bg-gradient-to-r from-cyan-400 to-emerald-400 hover:shadow-[0_0_28px_rgba(34,211,238,0.45)] transition-all duration-300"
    >
      Back to Home
    </Link>
  </main>
);

// Home page
const Home = () => (
  <main>
    <About />
    <Skills />
    <Experience />
    <Work />
    <Education />
    <Github />
    <Contact />
  </main>
);

const App = () => {
  return (
    <div className="bg-obsidian min-h-screen relative overflow-x-clip text-slate-100">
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
      </Router>
    </div>
  );
};

export default App;
