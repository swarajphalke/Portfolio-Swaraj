const AmbientBackground = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 pointer-events-none overflow-hidden z-0"
  >
    {/* Drifting royal blue aurora */}
    <div className="absolute -top-32 -left-24 w-[34rem] h-[34rem] rounded-full bg-blue-400/20 dark:bg-blue-600/18 blur-[110px] animate-aurora will-change-transform" />
    {/* Drifting indigo aurora */}
    <div className="absolute top-[38%] -right-32 w-[30rem] h-[30rem] rounded-full bg-indigo-300/25 dark:bg-indigo-500/15 blur-[120px] animate-aurora-reverse will-change-transform" />
    {/* Soft sky bottom glow */}
    <div className="absolute -bottom-40 left-1/3 w-[38rem] h-[38rem] rounded-full bg-sky-300/20 dark:bg-sky-600/10 blur-[130px] animate-aurora will-change-transform" />

    {/* Subtle precision dot grid with vignette mask */}
    <div className="absolute inset-0 dot-grid opacity-80 dark:opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_45%,transparent_100%)]" />

    {/* Top edge subtle horizon sheen */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-blue-500/45 to-transparent" />
  </div>
);

export default AmbientBackground;
