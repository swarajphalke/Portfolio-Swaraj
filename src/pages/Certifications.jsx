import Tilt from "react-parallax-tilt";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiAward } from "react-icons/fi";
import Reveal from "../components/Reveal";

// Import certification images (kept here so route-level lazy loading keeps them out of the main bundle)
import cloudCert from "../assets/certifications/cloud_computing.png";
import mlCert from "../assets/certifications/machine_learning_coursera.png";
import reactCert from "../assets/certifications/react_udemy.png";
import tailwindCert from "../assets/certifications/tailwindcss_udemy.png";
import webDevCert from "../assets/certifications/web_dev_coursera.png";
import jsCourseraCert from "../assets/certifications/javascript_coursera.png";
import jsUdemyCert from "../assets/certifications/javascript_udemy.png";
import uxCert from "../assets/certifications/ux_coursera.png";
import figmaCert from "../assets/certifications/figma_coursera.png";

const certifications = [
  {
    title: "Cloud Computing",
    provider: "NPTEL",
    year: "2024",
    image: cloudCert,
  },
  {
    title: "Machine Learning",
    provider: "Coursera",
    year: "2024",
    image: mlCert,
  },
  {
    title: "React Certification",
    provider: "Udemy",
    year: "2024",
    image: reactCert,
  },
  {
    title: "Tailwind CSS",
    provider: "Udemy",
    year: "2024",
    image: tailwindCert,
  },
  {
    title: "Web Development (HTML, CSS, JS)",
    provider: "Coursera",
    year: "2023",
    image: webDevCert,
  },
  {
    title: "JavaScript Certification",
    provider: "Coursera",
    year: "2024",
    image: jsCourseraCert,
  },
  {
    title: "JavaScript Certification",
    provider: "Udemy",
    year: "2024",
    image: jsUdemyCert,
  },
  {
    title: "UX Design Certification",
    provider: "Coursera",
    year: "2024",
    image: uxCert,
  },
  {
    title: "Figma Certification",
    provider: "Coursera",
    year: "2024",
    image: figmaCert,
  },
];

const Certifications = () => (
  <main className="flex flex-col min-h-screen text-slate-900 dark:text-slate-100 pt-28 sm:pt-32 pb-16">
    <section className="flex-grow px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-7xl mx-auto w-full">
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 transition-colors px-3 py-1.5 rounded-full bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40"
        >
          <FiArrowLeft aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      <div className="text-center mb-14">
        <span className="section-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 mb-4">
          <FiAward className="text-indigo-500 dark:text-indigo-300" aria-hidden="true" />
          <span>Credentials</span>
        </span>
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
          Certifications &amp; Learning
        </h1>
        <div className="mt-4 flex items-center justify-center gap-2">
          <span className="h-[2px] w-10 rounded-full bg-gradient-to-r from-transparent to-blue-500" />
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]" />
          <span className="h-[2px] w-10 rounded-full bg-gradient-to-l from-transparent to-indigo-500" />
        </div>
        <p className="text-slate-600 dark:text-slate-400 mt-4 text-sm sm:text-base max-w-2xl mx-auto">
          Recognized certifications validating my foundation across cloud,
          frontend, design, and software engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {certifications.map((cert, index) => (
          <Reveal
            key={`${cert.title}-${cert.provider}`}
            delay={Math.min(index * 60, 240)}
            className="h-full"
          >
            <Tilt
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              perspective={1100}
              scale={1.02}
              transitionSpeed={800}
              className="h-full"
            >
              <div className="relative h-full glass-card glass-card-hover rounded-2xl p-5 flex flex-col overflow-hidden group">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-500/80 to-indigo-500/80 opacity-80"
                />
                <div className="overflow-hidden rounded-xl mb-4 bg-slate-100 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 flex items-center justify-center p-2">
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate from ${cert.provider}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-48 object-contain transition-transform duration-500 group-hover:scale-105 rounded-lg"
                  />
                </div>
                <div className="mt-auto">
                  <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-300 transition-colors mb-1">
                    {cert.title}
                  </h2>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-indigo-600 dark:text-indigo-300 font-medium">
                      {cert.provider}
                    </span>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/70 text-slate-600 dark:text-slate-400">
                      {cert.year}
                    </span>
                  </div>
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  </main>
);

export default Certifications;
