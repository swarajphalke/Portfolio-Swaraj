import { FaLinkedin, FaInstagram, FaGithub } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";
import { navItems, socialLinks } from "../../constants";

const iconMap = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Instagram: FaInstagram,
};

const footerLinks = [
  ...navItems,
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (id) => {
    if (id === "certifications") {
      navigate("/certifications");
      return;
    }

    if (location.pathname !== "/") {
      navigate("/", { state: { scrollTo: id } });
      return;
    }

    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 mt-12 border-t border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-slate-950/40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-10 flex flex-col items-center text-center">
        <p className="font-mono text-lg font-semibold">
          <span className="text-blue-600 dark:text-blue-400">&lt;</span>
          <span className="text-slate-900 dark:text-slate-100">Swaraj</span>
          <span className="text-indigo-500 dark:text-indigo-400">/</span>
          <span className="text-slate-600 dark:text-slate-300">Phalke</span>
          <span className="text-blue-600 dark:text-blue-400">&gt;</span>
        </p>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-5"
        >
          {footerLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleClick(item.id)}
              className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors text-sm font-medium"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex justify-center gap-3 mt-6">
          {socialLinks.map((item) => {
            const Icon = iconMap[item.name];
            return (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Swaraj Phalke on ${item.name}`}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 hover:border-blue-500/40 hover:-translate-y-0.5 transition-all"
              >
                <Icon size={17} />
              </a>
            );
          })}
        </div>

        <p className="font-mono text-xs text-slate-500 mt-7">
          &copy; 2027 Swaraj Phalke. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
