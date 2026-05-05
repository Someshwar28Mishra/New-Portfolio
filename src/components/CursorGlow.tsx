import { useEffect, useState } from "react";

const CursorGlow = () => {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-[55] h-[400px] w-[400px] rounded-full blur-3xl transition-opacity duration-300 hidden md:block"
      style={{
        left: pos.x - 200,
        top: pos.y - 200,
        opacity: visible ? 0.25 : 0,
        background: "radial-gradient(circle, hsl(var(--primary) / 0.6), transparent 70%)",
      }}
    />
  );
};

export default CursorGlow;
