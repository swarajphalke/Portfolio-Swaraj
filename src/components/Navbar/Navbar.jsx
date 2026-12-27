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
      setIsScrolled(window.scrollY > 50);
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
    <nav
      aria-label="Primary navigation"
      className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 sm:px-12 md:px-16 lg:px-20 xl:px-32 ${
        isScrolled
          ? "bg-[rgba(5,4,20,0.85)] backdrop-blur-md shadow-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="text-white py-4 sm:py-5 flex justify-between items-center">
        {/* Logo */}
        <button
          type="button"
          className="text-lg sm:text-xl font-semibold cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded"
          onClick={() => handleMenuItemClick("about")}
          aria-label="Go to top of homepage"
        >
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Swaraj</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Phalke</span>
          <span className="text-[#8245ec]">&gt;</span>
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 lg:space-x-8 text-gray-300 text-sm sm:text-base">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleMenuItemClick(item.id)}
                className={`transition-colors hover:text-[#8245ec] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded ${
                  activeSection === item.id && !isCertificationsPage
                    ? "text-[#8245ec] font-medium"
                    : ""
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}

          <li>
            <Link
              to="/certifications"
              className={`transition-colors hover:text-[#8245ec] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded ${
                isCertificationsPage ? "text-[#8245ec] font-medium" : ""
              }`}
            >
              Certifications
            </Link>
          </li>
        </ul>

        {/* Desktop Icons */}
        <div className="hidden md:flex space-x-3 sm:space-x-4">
          {headerSocials.map((social) => {
            const Icon = socialIconMap[social.name];
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Swaraj Phalke on ${social.name}`}
                className="text-gray-300 hover:text-[#8245ec] transition-colors"
              >
                <Icon size={24} />
              </a>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden text-3xl text-[#8245ec] p-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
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
          className="absolute top-full left-1/2 -translate-x-1/2 w-11/12 sm:w-4/5 bg-[rgba(5,4,20,0.95)] backdrop-blur-lg z-50 rounded-lg shadow-xl border border-white/10 md:hidden animate-modal-in py-4"
        >
          <ul className="flex flex-col items-center space-y-4 text-gray-300 text-base sm:text-lg">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleMenuItemClick(item.id)}
                  className={`transition-colors hover:text-white ${
                    activeSection === item.id && !isCertificationsPage
                      ? "text-[#8245ec] font-medium"
                      : ""
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}

            <li>
              <Link
                to="/certifications"
                className={`transition-colors hover:text-white ${
                  isCertificationsPage ? "text-[#8245ec] font-medium" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                Certifications
              </Link>
            </li>
          </ul>

          <div className="flex justify-center space-x-5 mt-5 pt-4 border-t border-white/10">
            {headerSocials.map((social) => {
              const Icon = socialIconMap[social.name];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit Swaraj Phalke on ${social.name}`}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  <Icon size={24} />
                </a>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
