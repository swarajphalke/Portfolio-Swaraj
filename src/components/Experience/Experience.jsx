import { experiences } from "../../constants";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 px-4 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-6xl mx-auto"
    >
      <SectionHeading
        index="02"
        eyebrow="Career"
        title="Work Experience"
        subtitle="My progression from frontend fundamentals to enterprise .NET applications for global clients."
      />

      {/* Timeline */}
      <div className="relative">
        {/* Glowing vertical rail (desktop center) */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/80 via-emerald-400/40 to-transparent"
        />

        {/* Mobile left rail (compact, sleek) */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-2 -translate-x-1/2 top-2 bottom-0 w-[2px] bg-gradient-to-b from-cyan-400/75 via-emerald-400/35 to-transparent"
        />

        <div className="space-y-7 md:space-y-12">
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
                {/* Mobile glowing dot node */}
                <div
                  aria-hidden="true"
                  className={`md:hidden absolute left-2 -translate-x-1/2 top-6 z-10 flex items-center justify-center rounded-full ${
                    isCurrent
                      ? "w-3.5 h-3.5 bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.9)] ring-4 ring-emerald-400/20"
                      : "w-2.5 h-2.5 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] ring-4 ring-obsidian"
                  }`}
                >
                  {isCurrent && (
                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
                  )}
                </div>

                {/* Desktop circular logo node */}
                <div
                  className={`hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 items-center justify-center rounded-full bg-obsidian border-2 ${
                    isCurrent
                      ? "w-14 h-14 border-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.45)]"
                      : "w-12 h-12 border-cyan-400/70 shadow-[0_0_16px_rgba(34,211,238,0.25)]"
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
                    className="w-8 h-8 object-cover rounded-full bg-white"
                  />
                </div>

                {/* Experience Card */}
                <div
                  className={`ml-7 md:ml-0 w-[calc(100%-1.75rem)] md:w-[calc(50%-2.5rem)] glass-card glass-card-hover rounded-2xl p-4 sm:p-6 ${
                    isCurrent ? "border-emerald-400/35" : ""
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-3 sm:gap-3.5">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white rounded-xl overflow-hidden shadow-md flex-shrink-0 ring-1 ring-slate-200/20">
                      <img
                        src={experience.img}
                        alt={experience.company}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <h3 className="font-display text-base sm:text-xl font-semibold text-slate-100 leading-snug">
                          {experience.role}
                        </h3>
                        {isCurrent && (
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-cyan-300/90 font-medium mt-0.5">
                        {experience.company}
                      </p>
                      <p className="font-mono text-[11px] sm:text-xs text-slate-400 mt-1">
                        {experience.date}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-3.5 sm:mt-4 text-slate-300 text-[13px] sm:text-sm leading-relaxed">
                    {experience.desc}
                  </p>

                  {/* Skills */}
                  <ul className="flex flex-wrap gap-1.5 mt-3.5 sm:mt-4 pt-3.5 sm:pt-4 border-t border-slate-800/80">
                    {experience.skills.map((skill) => (
                      <li
                        key={skill}
                        className="font-mono text-[10.5px] sm:text-[11px] bg-cyan-500/10 text-cyan-200 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-cyan-400/20"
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
