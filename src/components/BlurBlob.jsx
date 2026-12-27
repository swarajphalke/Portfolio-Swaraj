const BlurBlob = ({
  position = { top: "50%", left: "50%" },
  size = { width: "30%", height: "40%" },
}) => {
  const { top, left } = position;
  const { width, height } = size;

  return (
    <div
      aria-hidden="true"
      className="absolute pointer-events-none -translate-x-1/2 -translate-y-1/2"
      style={{
        top,
        left,
        width,
        height,
      }}
    >
      <div className="w-full h-full bg-purple-500 rounded-full opacity-20 blur-3xl animate-blob will-change-transform" />
    </div>
  );
};

export default BlurBlob;
