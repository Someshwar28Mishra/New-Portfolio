import { ThemeProvider } from "@/hooks/useTheme";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import AnimatedBackground from "@/components/AnimatedBackground";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import EducationCerts from "@/sections/EducationCerts";
import Contact from "@/sections/Contact";

const Index = () => {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen overflow-x-hidden">
        <AnimatedBackground />
        <CursorGlow />
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <EducationCerts />
          <Contact />
        </main>
      </div>
    </ThemeProvider>
  );
};

export default Index;
