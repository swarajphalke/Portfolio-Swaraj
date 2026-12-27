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
  const currentYear = new Date().getFullYear();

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
    <footer className="relative z-10 text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw] border-t border-white/5">
      <div className="container mx-auto text-center">
        <h2 className="text-xl font-semibold text-purple-500">Swaraj Phalke</h2>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-4 sm:gap-x-6 gap-y-2 mt-4"
        >
          {footerLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleClick(item.id)}
              className="hover:text-purple-500 transition-colors text-sm sm:text-base my-1"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex flex-wrap justify-center space-x-5 mt-6">
          {socialLinks.map((item) => {
            const Icon = iconMap[item.name];
            return (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Swaraj Phalke on ${item.name}`}
                className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
              >
                <Icon />
              </a>
            );
          })}
        </div>

        <p className="text-sm text-gray-400 mt-6">
          © {currentYear} Swaraj Phalke. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
