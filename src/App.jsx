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
import BlurBlob from "./components/BlurBlob";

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

      // Defer slightly so the Home sections have mounted before scrolling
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
      className="w-10 h-10 rounded-full border-4 border-purple-500/30 border-t-purple-500 animate-spin"
      role="status"
      aria-label="Loading page"
    />
  </div>
);

const NotFound = () => (
  <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-24 relative z-10">
    <h1 className="text-6xl font-bold text-[#8245ec]">404</h1>
    <p className="text-xl text-white mt-4">Page not found</p>
    <p className="text-gray-400 mt-2 max-w-md">
      The page you are looking for does not exist or may have been moved.
    </p>
    <Link
      to="/"
      className="mt-6 inline-block text-white py-3 px-8 rounded-full font-semibold bg-gradient-to-r from-[#8245ec] to-purple-500 hover:opacity-90 transition"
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
    <div className="bg-[#050414] min-h-screen relative overflow-x-clip">
      <BlurBlob
        position={{ top: "35%", left: "20%" }}
        size={{ width: "30%", height: "40%" }}
      />

      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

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
