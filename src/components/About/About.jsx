import { useEffect, useState } from "react";
import Tilt from "react-parallax-tilt";
import { FiArrowDownRight, FiDownload, FiCode, FiLayers } from "react-icons/fi";
import { SiDotnet } from "react-icons/si";
import profileImage from "../../assets/profile.png";
import { projects } from "../../constants";

const ROLES = [
  ".NET Developer",
  "ASP.NET Core Developer",
  "C# Backend Developer",
  "Full-Stack .NET Developer",
];

const HERO_STATS = [
  { value: "2+", label: "Years Experience" },
  { value: `${projects.length}`, label: "Featured Projects" },
  { value: "9", label: "Certifications" },
  { value: ".NET", label: "Core Focus" },
];

const TypingText = ({
  words,
  typeSpeed = 85,
  eraseSpeed = 45,
  pauseDelay = 1800,
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDelay);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.slice(0, prev.length - 1)
              : currentWord.slice(0, prev.length + 1)
          );
        },
        isDeleting ? eraseSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typeSpeed, eraseSpeed, pauseDelay]);

  return (
    <span className="text-blue-600 dark:text-blue-300">
      {text}
      <span
        className="animate-cursor-blink ml-0.5 text-indigo-500 dark:text-indigo-400"
        aria-hidden="true"
      >
        _
      </span>
    </span>
  );
};

const About = () => {
  const scrollToProjects = () => {
    const section = document.getElementById("projects");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="about"
      className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-mono text-[10.5px] sm:text-xs max-w-full mb-6">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="whitespace-nowrap leading-none">
              Software Developer Trainee @ Senwell
              <span className="hidden sm:inline"> Solutions</span>
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-slate-50">
            Hi, I&apos;m{" "}
            <span className="text-gradient-shimmer block sm:inline">
              Swaraj Phalke
            </span>
          </h1>

          {/* Terminal Role Bar */}
          <div className="mt-5 inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/70 font-mono text-sm sm:text-base md:text-lg shadow-sm dark:shadow-inner">
            <span className="text-indigo-500 dark:text-indigo-400" aria-hidden="true">
              $
            </span>
            <span className="text-slate-500 dark:text-slate-400">role:</span>
            <TypingText words={ROLES} />
          </div>

          {/* Bio */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 mt-6 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            I am a{" "}
            <span className="text-slate-900 dark:text-slate-100 font-medium">
              .NET developer
            </span>{" "}
            with 2+ years of experience building scalable enterprise web
            applications. Skilled across back-end and front-end layers, I
            specialize in{" "}
            <span className="text-blue-600 dark:text-blue-300 font-medium">C#</span>,{" "}
            <span className="text-blue-600 dark:text-blue-300 font-medium">
              ASP.NET Core
            </span>
            ,{" "}
            <span className="text-blue-600 dark:text-blue-300 font-medium">
              SQL Server
            </span>
            , and modern web interfaces with React to ship reliable,
            high-performance solutions.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href="https://drive.google.com/file/d/1jynsTi4EyYbwoi4O0kSOpBcvYWPCJKxw/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 text-white py-3.5 px-7 rounded-full text-sm sm:text-base font-semibold bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 bg-[length:200%_auto] hover:bg-right hover:shadow-[0_12px_30px_-8px_rgba(37,99,235,0.55)] hover:scale-[1.02] transition-all duration-300"
            >
              <FiDownload className="text-lg" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <button
              type="button"
              onClick={scrollToProjects}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-slate-800 dark:text-slate-200 py-3.5 px-7 rounded-full text-sm sm:text-base font-medium border border-slate-300 dark:border-slate-700 bg-white/75 dark:bg-slate-900/60 hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-blue-300 hover:bg-blue-500/5 transition-all duration-300"
            >
              <span>Explore Projects</span>
              <FiArrowDownRight className="text-lg" aria-hidden="true" />
            </button>
          </div>

          {/* Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto lg:mx-0">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="glass-card rounded-xl px-3 py-3 text-center lg:text-left hover:border-blue-500/35 transition-colors"
              >
                <p className="font-display text-xl sm:text-2xl font-bold text-gradient">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column — Graphic Portrait Showcase */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[22rem] md:h-[22rem] flex items-center justify-center">
            {/* Ambient radial glow */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gradient-to-tr from-blue-500/25 via-indigo-500/20 to-sky-400/25 blur-2xl"
            />

            {/* Orbiting dashed ring */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-full border border-dashed border-blue-500/35 animate-spin-slow"
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6]" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-[0_0_12px_#6366f1]" />
            </div>

            {/* Tilted Portrait Frame */}
            <Tilt
              className="relative w-full h-full rounded-[2.25rem] p-[3px] bg-gradient-to-br from-blue-500 via-indigo-500/70 to-sky-400 shadow-[0_25px_60px_-20px_rgba(37,99,235,0.45)]"
              tiltMaxAngleX={12}
              tiltMaxAngleY={12}
              perspective={1000}
              scale={1.03}
              transitionSpeed={900}
              gyroscope={true}
            >
              <div className="w-full h-full rounded-[2.1rem] overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img
                  src={profileImage}
                  alt="Swaraj Phalke"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
            </Tilt>

            {/* Floating Graphic Chip: ASP.NET Core */}
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5 sm:gap-2 absolute -left-5 sm:-left-8 top-5 sm:top-10 glass-card rounded-xl px-2.5 sm:px-3 py-1 sm:py-2 border-blue-500/30 animate-float shadow-lg"
            >
              <SiDotnet className="text-blue-600 dark:text-blue-400 text-sm sm:text-lg" />
              <span className="font-mono text-[10px] sm:text-xs text-slate-800 dark:text-slate-200 whitespace-nowrap">
                ASP.NET Core
              </span>
            </div>

            {/* Floating Graphic Chip: Microservices */}
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5 sm:gap-2 absolute -right-5 sm:-right-7 bottom-11 sm:bottom-12 glass-card rounded-xl px-2.5 sm:px-3 py-1 sm:py-2 border-indigo-500/30 animate-float-delayed shadow-lg"
            >
              <FiLayers className="text-indigo-600 dark:text-indigo-400 text-xs sm:text-base" />
              <span className="font-mono text-[10px] sm:text-xs text-slate-800 dark:text-slate-200 whitespace-nowrap">
                Microservices
              </span>
            </div>

            {/* Floating Graphic Chip: Clean Code */}
            <div
              aria-hidden="true"
              className="flex items-center gap-1.5 sm:gap-2 absolute left-4 sm:left-6 -bottom-4 sm:-bottom-5 glass-card rounded-xl px-2.5 sm:px-3 py-1 sm:py-1.5 border-sky-500/30 animate-float shadow-lg"
            >
              <FiCode className="text-sky-600 dark:text-sky-400 text-xs sm:text-sm" />
              <span className="font-mono text-[10px] sm:text-[11px] text-slate-700 dark:text-slate-300 whitespace-nowrap">
                C# &middot; SQL &middot; React
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
