import { useEffect, useState } from "react";
import { Lightbulb, Menu, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
      <nav className={`mx-auto max-w-6xl px-4 ${scrolled ? "glass rounded-2xl mx-4 md:mx-auto" : ""}`}>
        <div className="flex items-center justify-between py-2 px-2">
          <a href="#home" className="flex items-center gap-2 group">
            <img
              src={logo}
              alt="Someshwar Mishra logo"
              className="h-10 w-10 object-contain drop-shadow-[0_0_12px_hsl(var(--primary)/0.6)] group-hover:scale-110 transition-transform"
            />
            <span className="font-display font-bold text-lg hidden sm:inline gradient-text">Someshwar</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={theme === "dark" ? "Turn the lights on" : "Turn the lights off"}
              className={`relative h-10 w-10 rounded-full glass flex items-center justify-center transition-all ${
                theme === "light" ? "shadow-[0_0_25px_hsl(48_100%_60%/0.9),inset_0_0_15px_hsl(48_100%_70%/0.6)]" : "hover:shadow-glow"
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="relative"
                >
                  <Lightbulb
                    className={`h-5 w-5 transition-colors ${
                      theme === "light"
                        ? "text-yellow-300 fill-yellow-300 drop-shadow-[0_0_8px_hsl(48_100%_60%)]"
                        : "text-muted-foreground"
                    }`}
                  />
                  {theme === "light" && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-yellow-300/40 blur-md"
                      animate={{ opacity: [0.5, 0.9, 0.5] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </button>
            <button
              onClick={() => setOpen(o => !o)}
              className="md:hidden h-10 w-10 rounded-full glass flex items-center justify-center"
              aria-label="Menu"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden flex flex-col gap-1 px-2 pb-3 overflow-hidden"
            >
              {links.map(l => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const id = l.href.slice(1);
                      const el = document.getElementById(id);
                      setOpen(false);
                      setTimeout(() => {
                        if (el) {
                          const y = el.getBoundingClientRect().top + window.scrollY - 80;
                          window.scrollTo({ top: y, behavior: "smooth" });
                          history.replaceState(null, "", l.href);
                        }
                      }, 250);
                    }}
                    className="block px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
