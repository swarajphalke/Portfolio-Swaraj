import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { FiArrowUpRight, FiGithub, FiExternalLink, FiX } from "react-icons/fi";
import { projects } from "../../constants";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => setSelectedProject(project);
  const handleCloseModal = () => {
    if (window.history.state?.projectModal !== undefined) {
      window.history.back();
    } else {
      setSelectedProject(null);
    }
  };

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Push a lightweight history entry so browser Back closes the modal instead of leaving the page
    window.history.pushState({ projectModal: selectedProject.id }, "");

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleCloseModal();
    };
    const handlePopState = () => {
      setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-24 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-7xl mx-auto"
    >
      <SectionHeading
        index="03"
        eyebrow="Selected Work"
        title="Featured Projects"
        subtitle="Real-time apps, AI-powered tools, and interactive web builds demonstrating clean architecture and modern UI."
      />

      {/* Projects Grid */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal
            key={project.id}
            delay={Math.min(index * 70, 280)}
            className="h-full"
          >
            <button
              type="button"
              onClick={() => handleOpenModal(project)}
              className="group h-full w-full text-left flex flex-col glass-card glass-card-hover rounded-2xl overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-44 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent opacity-40 dark:opacity-65 group-hover:opacity-80 transition-opacity"
                />
                <span className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-950/80 text-blue-600 dark:text-blue-300 border border-blue-500/25 backdrop-blur-md inline-flex items-center gap-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Details <FiArrowUpRight aria-hidden="true" />
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow w-full">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/70 text-[11px] text-indigo-700 dark:text-indigo-300 rounded-md px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 5 && (
                    <span className="font-mono text-[11px] text-slate-500 px-1 py-0.5">
                      +{project.tags.length - 5}
                    </span>
                  )}
                </div>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {/* Modal rendered via portal above Navbar & Edith */}
      {selectedProject &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={handleCloseModal}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/50 dark:bg-slate-950/85 backdrop-blur-md p-4 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative glass-card border-blue-500/25 rounded-2xl w-full max-w-xl overflow-hidden animate-modal-in bg-white dark:bg-[#0e1424]"
            >
              {/* Top gradient bar */}
              <div
                aria-hidden="true"
                className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-sky-400"
              />

              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="Close project details"
                className="absolute top-3 right-3 z-10 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-300 transition bg-white/95 dark:bg-slate-950/85 border border-slate-300 dark:border-slate-700 rounded-full w-8 h-8 flex items-center justify-center shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <FiX size={16} />
              </button>

              {/* Image */}
              <div className="w-full bg-slate-100 dark:bg-slate-950/60 flex justify-center p-3 sm:p-5">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="max-h-[165px] sm:max-h-[225px] w-full object-contain rounded-xl shadow-md"
                />
              </div>

              {/* Details */}
              <div className="p-4 sm:p-6">
                <h3
                  id="project-modal-title"
                  className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-50 mb-2"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mb-4 leading-relaxed">
                  {selectedProject.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono bg-blue-500/10 border border-blue-500/20 text-[10.5px] sm:text-xs text-blue-700 dark:text-blue-200 rounded-md px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-row gap-2.5 sm:gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:border-blue-500/40 text-slate-900 dark:text-slate-100 px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition"
                  >
                    <FiGithub size={15} aria-hidden="true" />
                    <span>View Source</span>
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-[0_10px_24px_-6px_rgba(37,99,235,0.5)] text-white px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition"
                  >
                    <FiExternalLink size={15} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};

export default Work;
