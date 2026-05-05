const AnimatedBackground = () => {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-primary/30 mix-blend-screen filter blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-accent/30 mix-blend-screen filter blur-3xl animate-blob animation-delay-2000" />
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full bg-secondary/30 mix-blend-screen filter blur-3xl animate-blob animation-delay-4000" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:60px_60px] opacity-[0.07]" />
    </div>
  );
};

export default AnimatedBackground;
