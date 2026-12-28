import { useState, useEffect, useRef } from "react";
import { FiMenu, FiX, FiSun, FiMoon } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { navItems, socialLinks } from "../../constants";
import { useTheme } from "../../context/ThemeContext";

const headerSocials = socialLinks.filter(
  (s) => s.name === "GitHub" || s.name === "LinkedIn"
);

const socialIconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
};

const ACTIVE_LINK_CLASSES =
  "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_4px_14px_-2px_rgba(37,99,235,0.55)] border border-transparent";
const INACTIVE_LINK_CLASSES =
  "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-300/40 dark:hover:bg-slate-800/60 border border-transparent";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);
  const manualScrollUntilRef = useRef(0);

  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const isCertificationsPage = location.pathname === "/certifications";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    const scrollTarget = location.state?.scrollTo;
    if (scrollTarget) {
      setActiveSection(scrollTarget);
      manualScrollUntilRef.current = Date.now() + 900;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualScrollUntilRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.05, 0.2, 0.4, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname, location.state]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    manualScrollUntilRef.current = Date.now() + 900;

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl transition-all duration-300 px-4 sm:px-6 ${
          isScrolled || isOpen
            ? "glass-card border-blue-500/20 shadow-[0_16px_40px_-18px_rgba(15,23,42,0.22)] dark:shadow-[0_16px_40px_-16px_rgba(0,0,0,0.85)] py-3"
            : "bg-white/40 dark:bg-slate-950/30 border border-transparent py-3.5"
        }`}
      >
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <button
            type="button"
            className="font-mono text-base sm:text-lg font-semibold cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg px-1 flex items-center gap-1 group"
            onClick={() => handleMenuItemClick("about")}
            aria-label="Go to top of homepage"
          >
            <span className="text-blue-600 dark:text-blue-400 group-hover:-translate-x-0.5 transition-transform">
              &lt;
            </span>
            <span className="text-slate-900 dark:text-slate-100">Swaraj</span>
            <span className="text-indigo-500 dark:text-indigo-400">/</span>
            <span className="text-slate-600 dark:text-slate-300">Phalke</span>
            <span className="text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
              &gt;
            </span>
          </button>

          {/* Desktop Pill Menu */}
          <ul className="hidden md:flex items-center gap-1 rounded-full bg-slate-200/75 dark:bg-slate-900/70 border border-slate-300/70 dark:border-slate-700/60 p-1">
            {navItems.map((item) => {
              const isActive =
                activeSection === item.id && !isCertificationsPage;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleMenuItemClick(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive ? ACTIVE_LINK_CLASSES : INACTIVE_LINK_CLASSES
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}

            <li>
              <Link
                to="/certifications"
                onClick={() => {
                  setActiveSection("");
                  setIsOpen(false);
                }}
                className={`block px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isCertificationsPage
                    ? ACTIVE_LINK_CLASSES
                    : INACTIVE_LINK_CLASSES
                }`}
              >
                Certifications
              </Link>
            </li>
          </ul>

          {/* Desktop Right Controls */}
          <div className="hidden md:flex items-center gap-1.5">
            {headerSocials.map((social) => {
              const Icon = socialIconMap[social.name];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Swaraj Phalke on ${social.name}`}
                  className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-300 hover:bg-blue-500/10 border border-transparent hover:border-blue-500/25 transition-all"
                >
                  <Icon size={18} />
                </a>
              );
            })}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 bg-slate-200/70 dark:bg-slate-900/70 hover:text-blue-600 dark:hover:text-blue-300 border border-slate-300/70 dark:border-slate-700/60 hover:border-blue-500/40 transition-all"
            >
              {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="text-lg text-slate-700 dark:text-slate-200 p-2 rounded-xl bg-slate-200/80 dark:bg-slate-900/70 border border-slate-300/70 dark:border-slate-700/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>

            <button
              type="button"
              className="text-2xl text-blue-600 dark:text-blue-400 p-1.5 rounded-xl bg-blue-500/10 border border-blue-500/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="mt-3 pt-4 pb-2 border-t border-slate-200 dark:border-slate-700/60 md:hidden animate-modal-in"
          >
            <ul className="flex flex-col items-stretch gap-1.5 text-slate-700 dark:text-slate-300 text-base">
              {navItems.map((item) => {
                const isActive =
                  activeSection === item.id && !isCertificationsPage;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleMenuItemClick(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl font-medium transition-all ${
                        isActive
                          ? ACTIVE_LINK_CLASSES
                          : "hover:bg-slate-200/60 dark:hover:bg-slate-800/70"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}

              <li>
                <Link
                  to="/certifications"
                  onClick={() => {
                    setActiveSection("");
                    setIsOpen(false);
                  }}
                  className={`block w-full px-4 py-2.5 rounded-xl font-medium transition-all ${
                    isCertificationsPage
                      ? ACTIVE_LINK_CLASSES
                      : "hover:bg-slate-200/60 dark:hover:bg-slate-800/70"
                  }`}
                >
                  Certifications
                </Link>
              </li>
            </ul>

            <div className="flex justify-center gap-4 mt-4 pt-3 border-t border-slate-200 dark:border-slate-800">
              {headerSocials.map((social) => {
                const Icon = socialIconMap[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Swaraj Phalke on ${social.name}`}
                    className="p-2.5 rounded-xl text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-300 bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700/60 transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
