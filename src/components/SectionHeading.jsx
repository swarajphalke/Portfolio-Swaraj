import Reveal from "./Reveal";

const SectionHeading = ({ index, eyebrow, title, subtitle }) => (
  <Reveal className="text-center mb-14">
    <span className="section-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 mb-4">
      <span className="text-indigo-600 dark:text-indigo-300">{index}</span>
      <span className="text-slate-400 dark:text-slate-500">{"//"}</span>
      <span>{eyebrow}</span>
    </span>
    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
      {title}
    </h2>
    <div className="mt-4 flex items-center justify-center gap-2">
      <span className="h-[2px] w-10 rounded-full bg-gradient-to-r from-transparent to-blue-500" />
      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]" />
      <span className="h-[2px] w-10 rounded-full bg-gradient-to-l from-transparent to-indigo-500" />
    </div>
    {subtitle && (
      <p className="text-slate-600 dark:text-slate-400 mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
  </Reveal>
);

export default SectionHeading;
