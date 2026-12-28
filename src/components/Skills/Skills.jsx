import Tilt from "react-parallax-tilt";
import { SkillsInfo } from "../../constants";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const accentBorders = [
  "from-blue-600 to-sky-400",
  "from-indigo-500 to-blue-500",
  "from-sky-500 to-indigo-500",
  "from-blue-500 to-indigo-600",
];

const Skills = () => (
  <section
    id="skills"
    className="relative py-20 sm:py-24 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-7xl mx-auto"
  >
    <SectionHeading
      index="01"
      eyebrow="Tech Stack"
      title="Skills & Technologies"
      subtitle="A focused engineering toolkit built through enterprise .NET development, full-stack projects, and continuous learning."
    />

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      {SkillsInfo.map((category, idx) => (
        <Reveal key={category.title} delay={idx * 90} className="h-full">
          <Tilt
            tiltMaxAngleX={6}
            tiltMaxAngleY={6}
            perspective={1100}
            scale={1.01}
            transitionSpeed={800}
            gyroscope={true}
            className="h-full"
          >
            <div className="relative glass-card glass-card-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col overflow-hidden">
              {/* Top gradient hairline accent */}
              <div
                aria-hidden="true"
                className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${
                  accentBorders[idx % accentBorders.length]
                } opacity-85`}
              />

              {/* Category Header */}
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
                  {category.title}
                </h3>
                <span className="font-mono text-xs px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-blue-600 dark:text-blue-300 border border-slate-200 dark:border-slate-700/80">
                  {category.skills.length} skills
                </span>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {category.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 px-3 py-2.5 hover:border-blue-500/50 hover:bg-blue-500/5 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      {skill.logo ? (
                        <img
                          src={skill.logo}
                          alt={`${skill.name} logo`}
                          loading="lazy"
                          decoding="async"
                          className="w-6 h-6 object-contain flex-shrink-0"
                        />
                      ) : (
                        <Icon
                          aria-hidden="true"
                          className="w-6 h-6 flex-shrink-0"
                          style={{ color: skill.color }}
                        />
                      )}
                      <span className="text-xs sm:text-[13px] font-medium text-slate-800 dark:text-slate-200 truncate">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </Tilt>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Skills;
