import { useEffect, useState } from "react";
import { FiArrowUpRight, FiGithub, FiExternalLink, FiX } from "react-icons/fi";
import { projects } from "../../constants";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => setSelectedProject(project);
  const handleCloseModal = () => setSelectedProject(null);

  // Close on Escape and lock background scroll while modal is open
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleCloseModal();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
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
          <Reveal key={project.id} delay={Math.min(index * 70, 280)} className="h-full">
            <button
              type="button"
              onClick={() => handleOpenModal(project)}
              className="group h-full w-full text-left flex flex-col glass-card glass-card-hover rounded-2xl overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-44 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent opacity-60 group-hover:opacity-85 transition-opacity"
                />
                <span className="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/75 text-cyan-300 border border-cyan-400/25 backdrop-blur-md inline-flex items-center gap-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  Details <FiArrowUpRight aria-hidden="true" />
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow w-full">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm line-clamp-3 leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-slate-800/80">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono bg-slate-900/90 border border-slate-700/70 text-[11px] text-emerald-300 rounded-md px-2 py-0.5"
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

      {/* Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={handleCloseModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative glass-card border-cyan-400/25 rounded-2xl w-full max-w-2xl mx-auto my-8 overflow-hidden animate-modal-in"
          >
            {/* Top gradient bar */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 text-slate-200 hover:text-cyan-300 transition bg-slate-950/70 hover:bg-slate-900 border border-slate-700 rounded-full w-9 h-9 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <FiX size={18} />
            </button>

            {/* Image */}
            <div className="w-full bg-slate-950/60 flex justify-center p-5 sm:p-6">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="max-h-[280px] w-full object-contain rounded-xl shadow-2xl"
              />
            </div>

            {/* Details */}
            <div className="p-6 sm:p-7">
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-slate-50 mb-3"
              >
                {selectedProject.title}
              </h3>
              <p className="text-slate-300 text-sm sm:text-base mb-5 leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono bg-cyan-500/10 border border-cyan-400/20 text-xs text-cyan-200 rounded-md px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/40 text-slate-100 px-4 py-3 rounded-xl text-sm font-semibold transition"
                >
                  <FiGithub size={16} aria-hidden="true" />
                  <span>View Source</span>
                </a>
                <a
                  href={selectedProject.webapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:shadow-[0_0_24px_rgba(34,211,238,0.4)] text-slate-950 px-4 py-3 rounded-xl text-sm font-semibold transition"
                >
                  <FiExternalLink size={16} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
