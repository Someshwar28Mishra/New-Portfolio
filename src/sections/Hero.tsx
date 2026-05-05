import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Download, ArrowRight, Sparkles } from "lucide-react";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import avatar from "@/assets/avatar.png";

const roles = ["Software Engineer","AI Enthusiast"];

const Hero = () => {
  const [text, setText] = useState("");
  const isMobile = useIsMobile();
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const avatarWrapRef = useRef<HTMLDivElement>(null);
  const [eye, setEye] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const current = roles[idx];
    const speed = deleting ? 50 : 100;
    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setTimeout(() => setDeleting(true), 1500);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setIdx((idx + 1) % roles.length);
        return;
      }
      setText(deleting ? current.substring(0, text.length - 1) : current.substring(0, text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = avatarWrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2.6;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const max = 4;
      const f = Math.min(1, dist / 220);
      setEye({ x: (dx / dist) * max * f, y: (dy / dist) * max * f });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center section-padding pt-32">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1.3fr_1fr] gap-12 items-center">
        <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm mb-8"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="text-muted-foreground">Available for opportunities</span>
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6"
        >
          Hi, I'm <span className="gradient-text">Someshwar</span>
          <br />
          <span className="text-foreground">Mishra</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl md:text-2xl text-muted-foreground mb-4 font-mono h-8"
        >
          <span className="text-primary">&gt;</span> <span className="cursor-blink text-foreground">{text}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10"
        >
          Building scalable web apps & intelligent solutions with React, Angular and modern web technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap gap-4 mb-10"
        >
          <Button asChild size="lg" className="bg-gradient-hero hover:opacity-90 text-primary-foreground shadow-glow rounded-full px-8 group">
            <a href="#projects">
              View Projects <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="glass border-glass-border rounded-full px-8 hover:shadow-glow">
            <a href="https://drive.google.com/file/d/12wjWbsIOizfd9QlyOJOyS3tPQvSZ1aKn/view?usp=sharing" target="_blank" download>
              <Download className="mr-2 h-4 w-4" /> Download Resume
            </a>
          </Button>
        </motion.div>

        </div>

        {/* Movable Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative flex justify-center lg:justify-end order-first lg:order-last"
        >
          <motion.div
            ref={avatarWrapRef}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-[260px] h-[320px] sm:w-[360px] sm:h-[440px] md:w-[460px] md:h-[540px] flex items-center justify-center"
          >
            {/* Glow */}
            <div className="absolute inset-10 rounded-full bg-gradient-hero blur-3xl opacity-40 animate-pulse" />

            <div className="relative">
              <img
                src={avatar}
                alt="Someshwar Mishra avatar"
                width={768}
                height={896}
                draggable={false}
                className="relative w-52 sm:w-72 md:w-96 h-auto object-contain drop-shadow-[0_0_40px_hsl(var(--primary)/0.5)] select-none pointer-events-none"
              />
            </div>

            {/* Orbiting social icons */}
            {[
              { Icon: Github, href: "https://github.com/someshwar28mishra", label: "GitHub", duration: 22, angle: 0 },
              { Icon: Linkedin, href: "https://linkedin.com/in/someshwar-mishra", label: "LinkedIn", duration: 22, angle: 90 },
              { Icon: SiLeetcode, href: "https://leetcode.com/u/_someshwar-28/", label: "LeetCode", duration: 22, angle: 180 },
              { Icon: SiGeeksforgeeks, href: "https://www.geeksforgeeks.org/profile/mishrasomep2vt", label: "GeeksforGeeks", duration: 22, angle: 270 },
            ].map(({ Icon, href, label, duration, angle }) => {
              const delay = `${-(duration * angle) / 360}s`;
              const radius = isMobile ? 120 : 180;
              return (
                <div
                  key={label}
                  className="absolute top-1/2 left-1/2 w-0 h-0 pointer-events-none"
                  style={{
                    animation: `orbit ${duration}s linear infinite`,
                    animationDelay: delay,
                  }}
                >
                  <div
                    className="absolute"
                    style={{ transform: `translateX(${radius}px) translateY(-22px)` }}
                  >
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      title={label}
                      className="block h-10 w-10 sm:h-11 sm:w-11 rounded-full glass flex items-center justify-center hover:shadow-neon hover:scale-110 transition-all pointer-events-auto"
                      style={{
                        animation: `orbit-reverse ${duration}s linear infinite`,
                        animationDelay: delay,
                      }}
                    >
                      <Icon className="h-5 w-5 text-primary" />
                    </a>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
