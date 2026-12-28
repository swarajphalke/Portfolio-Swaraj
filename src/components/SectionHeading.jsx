import Reveal from "./Reveal";

const SectionHeading = ({ index, eyebrow, title, subtitle }) => (
  <Reveal className="text-center mb-14">
    <span className="section-eyebrow inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/20 mb-4">
      <span className="text-emerald-400">{index}</span>
      <span className="text-slate-500">{"//"}</span>
      <span>{eyebrow}</span>
    </span>
    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-slate-50 tracking-tight">
      {title}
    </h2>
    <div className="mt-4 flex items-center justify-center gap-2">
      <span className="h-[2px] w-10 rounded-full bg-gradient-to-r from-transparent to-cyan-400" />
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
      <span className="h-[2px] w-10 rounded-full bg-gradient-to-l from-transparent to-emerald-400" />
    </div>
    {subtitle && (
      <p className="text-slate-400 mt-4 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
  </Reveal>
);

export default SectionHeading;
