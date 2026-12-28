import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { navItems, socialLinks } from "../../constants";

const headerSocials = socialLinks.filter(
  (s) => s.name === "GitHub" || s.name === "LinkedIn"
);

const socialIconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [isScrolled, setIsScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const isCertificationsPage = location.pathname === "/certifications";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track active section on scroll while on the home page
  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      const section = document.getElementById(sectionId);
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-8 pt-3 sm:pt-4 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl transition-all duration-300 px-4 sm:px-6 ${
          isScrolled
            ? "glass-card border-cyan-400/20 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.85)] py-3"
            : "bg-slate-950/30 border border-transparent py-3.5"
        }`}
      >
        <div className="flex justify-between items-center">
          {/* Brand Logo */}
          <button
            type="button"
            className="font-mono text-base sm:text-lg font-semibold cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg px-1 flex items-center gap-1 group"
            onClick={() => handleMenuItemClick("about")}
            aria-label="Go to top of homepage"
          >
            <span className="text-cyan-400 group-hover:-translate-x-0.5 transition-transform">
              &lt;
            </span>
            <span className="text-slate-100">Swaraj</span>
            <span className="text-emerald-400">/</span>
            <span className="text-slate-300">Phalke</span>
            <span className="text-cyan-400 group-hover:translate-x-0.5 transition-transform">
              &gt;
            </span>
          </button>

          {/* Desktop Pill Menu */}
          <ul className="hidden md:flex items-center gap-1 rounded-full bg-slate-900/60 border border-slate-700/50 p-1">
            {navItems.map((item) => {
              const isActive =
                activeSection === item.id && !isCertificationsPage;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleMenuItemClick(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-400/20 to-emerald-400/20 text-cyan-300 border border-cyan-400/35 shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                        : "text-slate-300 hover:text-white border border-transparent"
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
                className={`block px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isCertificationsPage
                    ? "bg-gradient-to-r from-cyan-400/20 to-emerald-400/20 text-cyan-300 border border-cyan-400/35 shadow-[0_0_16px_rgba(34,211,238,0.18)]"
                    : "text-slate-300 hover:text-white border border-transparent"
                }`}
              >
                Certifications
              </Link>
            </li>
          </ul>

          {/* Desktop Socials */}
          <div className="hidden md:flex items-center gap-2">
            {headerSocials.map((social) => {
              const Icon = socialIconMap[social.name];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Swaraj Phalke on ${social.name}`}
                  className="p-2 rounded-xl text-slate-300 hover:text-cyan-300 hover:bg-cyan-400/10 border border-transparent hover:border-cyan-400/25 transition-all"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden text-2xl text-cyan-400 p-1.5 rounded-xl bg-cyan-400/10 border border-cyan-400/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="mt-3 pt-4 pb-2 border-t border-slate-700/60 md:hidden animate-modal-in"
          >
            <ul className="flex flex-col items-stretch gap-1.5 text-slate-300 text-base">
              {navItems.map((item) => {
                const isActive =
                  activeSection === item.id && !isCertificationsPage;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleMenuItemClick(item.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-400/20 to-emerald-400/15 text-cyan-300 border border-cyan-400/30 font-medium"
                          : "hover:bg-slate-800/70 hover:text-white"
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
                  className={`block w-full px-4 py-2.5 rounded-xl transition-all ${
                    isCertificationsPage
                      ? "bg-gradient-to-r from-cyan-400/20 to-emerald-400/15 text-cyan-300 border border-cyan-400/30 font-medium"
                      : "hover:bg-slate-800/70 hover:text-white"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Certifications
                </Link>
              </li>
            </ul>

            <div className="flex justify-center gap-4 mt-4 pt-3 border-t border-slate-800">
              {headerSocials.map((social) => {
                const Icon = socialIconMap[social.name];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Swaraj Phalke on ${social.name}`}
                    className="p-2.5 rounded-xl text-slate-300 hover:text-cyan-300 bg-slate-900/70 border border-slate-700/60 transition-colors"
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
