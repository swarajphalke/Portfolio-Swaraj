import { useEffect, useState } from "react";
import { projects } from "../../constants";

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
      className="py-16 px-[6vw] md:px-[10vw] lg:px-[14vw] font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-20 h-1 bg-purple-500 mx-auto mt-2 rounded-full" />
        <p className="text-gray-400 mt-3 text-sm md:text-base max-w-xl mx-auto">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => handleOpenModal(project)}
            className="text-left flex flex-col border border-gray-700 bg-gray-900 rounded-xl shadow-lg overflow-hidden cursor-pointer hover:scale-[1.02] hover:shadow-purple-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 transition-all duration-300"
          >
            {/* Thumbnail */}
            <div className="p-3 w-full">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-40 object-cover rounded-lg"
              />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-grow w-full">
              <h3 className="text-lg md:text-xl font-semibold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm line-clamp-3 mb-3">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#251f38] text-xs font-semibold text-purple-400 rounded-md px-2 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={handleCloseModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 overflow-y-auto"
        >
          {/* Modal Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#1a1a2e] border border-gray-700/80 rounded-xl shadow-2xl w-full max-w-xl mx-auto my-8 animate-modal-in"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="Close project details"
              className="absolute top-3 right-3 text-white text-2xl font-bold hover:text-purple-400 transition bg-black/50 hover:bg-black/70 rounded-full w-9 h-9 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              &times;
            </button>

            {/* Modal Content */}
            <div className="flex flex-col h-full">
              {/* Image */}
              <div className="w-full flex justify-center px-4 pt-8">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="max-w-md max-h-[250px] w-full object-contain rounded-lg shadow-lg"
                />
              </div>

              {/* Details */}
              <div className="p-5 sm:p-6">
                <h3
                  id="project-modal-title"
                  className="text-lg md:text-xl font-semibold text-white mb-3"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-gray-300 text-sm md:text-base mb-4 leading-relaxed">
                  {selectedProject.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[#251f38] text-xs font-semibold text-purple-400 rounded-md px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-200 px-3 py-2.5 rounded-lg text-sm font-semibold text-center transition"
                  >
                    View Code
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-purple-600 hover:bg-purple-700 text-white px-3 py-2.5 rounded-lg text-sm font-semibold text-center transition"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Work;
