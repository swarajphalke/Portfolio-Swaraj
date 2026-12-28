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
          className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500/80 via-indigo-500/40 to-transparent"
        />

        {/* Mobile left rail (compact, sleek) */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-2 -translate-x-1/2 top-2 bottom-0 w-[2px] bg-gradient-to-b from-blue-500/75 via-indigo-500/35 to-transparent"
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
                      ? "w-3.5 h-3.5 bg-emerald-500 shadow-[0_0_14px_rgba(16,185,129,0.85)] ring-4 ring-emerald-500/20"
                      : "w-2.5 h-2.5 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.75)] ring-4 ring-[#f6f8fc] dark:ring-[#080b14]"
                  }`}
                >
                  {isCurrent && (
                    <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-60" />
                  )}
                </div>

                {/* Desktop circular logo node */}
                <div
                  className={`hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 items-center justify-center rounded-full bg-white dark:bg-obsidian border-2 ${
                    isCurrent
                      ? "w-14 h-14 border-emerald-500 shadow-[0_0_24px_rgba(16,185,129,0.4)]"
                      : "w-12 h-12 border-blue-500/70 shadow-[0_0_16px_rgba(59,130,246,0.25)]"
                  }`}
                >
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border border-emerald-500 animate-ping opacity-40"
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
                    isCurrent ? "!border-emerald-500/40" : ""
                  }`}
                >
                  {/* Header */}
                  <div className="flex items-start gap-3 sm:gap-3.5">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white rounded-xl overflow-hidden shadow-sm flex-shrink-0 ring-1 ring-slate-200 dark:ring-slate-200/20">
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
                        <h3 className="font-display text-base sm:text-xl font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                          {experience.role}
                        </h3>
                        {isCurrent && (
                          <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-300 font-medium mt-0.5">
                        {experience.company}
                      </p>
                      <p className="font-mono text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {experience.date}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-3.5 sm:mt-4 text-slate-600 dark:text-slate-300 text-[13px] sm:text-sm leading-relaxed">
                    {experience.desc}
                  </p>

                  {/* Skills */}
                  <ul className="flex flex-wrap gap-1.5 mt-3.5 sm:mt-4 pt-3.5 sm:pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                    {experience.skills.map((skill) => (
                      <li
                        key={skill}
                        className="font-mono text-[10.5px] sm:text-[11px] bg-blue-500/10 text-blue-700 dark:text-blue-200 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md border border-blue-500/20"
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
