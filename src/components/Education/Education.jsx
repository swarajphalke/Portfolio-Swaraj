import { education } from "../../constants";
import SectionHeading from "../SectionHeading";
import Reveal from "../Reveal";

const Education = () => {
  return (
    <section
      id="education"
      className="relative py-20 sm:py-24 px-6 sm:px-10 md:px-16 lg:px-20 xl:px-28 max-w-7xl mx-auto"
    >
      <SectionHeading
        index="04"
        eyebrow="Academics"
        title="Education"
        subtitle="My academic foundation in Computer Science and Engineering."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {education.map((edu, index) => (
          <Reveal key={edu.id} delay={index * 90} className="h-full">
            <div className="relative h-full glass-card glass-card-hover rounded-2xl p-6 flex flex-col overflow-hidden">
              {/* Top accent bar */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-500/80 to-indigo-500/80 opacity-80"
              />

              {/* Header */}
              <div className="flex items-start gap-3.5 mb-4 md:min-h-[4.75rem]">
                <div className="w-12 h-12 bg-white rounded-xl overflow-hidden shadow-sm flex-shrink-0 ring-1 ring-slate-200 dark:ring-slate-200/20 mt-0.5">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] text-blue-600 dark:text-blue-300 block mb-1">
                    {edu.date}
                  </span>
                  <h3 className="font-display text-[15px] sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-tight">
                    {edu.school}
                  </h3>
                </div>
              </div>

              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300 leading-snug mb-3 md:min-h-[2.75rem]">
                {edu.degree}
              </p>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed flex-grow">
                {edu.desc}
              </p>

              <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between">
                <span className="font-mono text-xs text-slate-500 uppercase tracking-wider">
                  Grade
                </span>
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/25">
                  {edu.grade}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Education;
