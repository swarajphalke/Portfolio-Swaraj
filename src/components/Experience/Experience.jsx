import { experiences } from "../../constants";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto"
    >
      <SectionHeading
        index="02"
        eyebrow="Career"
        title="Work Experience"
        subtitle="My progression from frontend fundamentals to enterprise .NET applications for global clients."
      />

      {/* Timeline */}
      <div className="relative">
        {/* Glowing vertical rail (desktop) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/80 via-emerald-400/40 to-transparent"
        />

        {/* Mobile left rail */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/70 via-emerald-400/30 to-transparent"
        />

        <div className="space-y-10 md:space-y-12">
          {experiences.map((experience, index) => {
            const isLeft = index % 2 === 0;
            const isCurrent = experience.date.toLowerCase().includes("present");

            return (
              <Reveal
                key={experience.id}
                delay={Math.min(index * 70, 280)}
                className={`relative flex flex-col md:flex-row items-start md:items-center ${
                  isLeft ? "md:justify-start" : "md:justify-end"
                }`}
              >
                {/* Timeline Node (Desktop center / Mobile left) */}
                <div
                  className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10 flex items-center justify-center rounded-full bg-obsidian border-2 ${
                    isCurrent
                      ? "w-11 h-11 md:w-14 md:h-14 border-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.45)]"
                      : "w-9 h-9 md:w-12 md:h-12 border-cyan-400/70 shadow-[0_0_16px_rgba(34,211,238,0.25)]"
                  }`}
                >
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-emerald-400 animate-ping opacity-40"
                    />
                  )}
                  <img
                    src={experience.img}
                    alt={experience.company}
                    loading="lazy"
                    decoding="async"
                    className="w-6 h-6 md:w-8 md:h-8 object-cover rounded-full bg-white"
                  />
                </div>

                {/* Experience Card */}
                <div
                  className={`ml-12 md:ml-0 w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] glass-card glass-card-hover rounded-2xl p-5 sm:p-6 ${
                    isCurrent ? "border-emerald-400/35" : ""
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-12 h-12 bg-white rounded-xl overflow-hidden shadow-md flex-shrink-0 ring-1 ring-slate-200/20">
                      <img
                        src={experience.img}
                        alt={experience.company}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg sm:text-xl font-semibold text-slate-100 leading-snug">
                          {experience.role}
                        </h3>
                        {isCurrent && (
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-cyan-300/90 font-medium mt-0.5">
                        {experience.company}
                      </p>
                      <p className="font-mono text-xs text-slate-400 mt-1">
                        {experience.date}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-slate-300 text-sm leading-relaxed">
                    {experience.desc}
                  </p>

                  {/* Skills */}
                  <ul className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-slate-800/80">
                    {experience.skills.map((skill) => (
                      <li
                        key={skill}
                        className="font-mono text-[11px] bg-cyan-500/10 text-cyan-200 px-2.5 py-1 rounded-md border border-cyan-400/20"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
