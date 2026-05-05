import { motion } from "framer-motion";
import { useMemo } from "react";
import { FaAws, FaWordpress } from "react-icons/fa";
import {
  SiC, SiOpenjdk, SiPython, SiJavascript, SiMysql,
  SiReact, SiRedux, SiNodedotjs, SiExpress, SiHtml5, SiCss, SiAngular, SiIonic,
  SiDocker, SiMongodb, SiGit, SiJira,
  SiLangchain, SiLanggraph, SiOpenai, SiClaude, SiReplit, SiGooglegemini,
} from "react-icons/si";
import { Code2, Globe, Wrench, BookOpen, Brain, Network, Database, Cpu, Boxes, Workflow, Sparkles, Bot, Heart } from "lucide-react";
import { IconType } from "react-icons";

type Skill = { name: string; Icon: IconType | typeof Code2; color: string };

const groups: { title: string; tag: string; headerIcon: typeof Code2; skills: Skill[] }[] = [
  {
    title: "Programming Languages",
    tag: "core",
    headerIcon: Code2,
    skills: [
      { name: "C", Icon: SiC, color: "#A8B9CC" },
      { name: "Java", Icon: SiOpenjdk, color: "#ED8B00" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "SQL", Icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    title: "Web Technologies",
    tag: "frontend",
    headerIcon: Globe,
    skills: [
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Redux", Icon: SiRedux, color: "#764ABC" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express", Icon: SiExpress, color: "#cccccc" },
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
      { name: "Angular", Icon: SiAngular, color: "#DD0031" },
      { name: "Ionic", Icon: SiIonic, color: "#3880FF" },
    ],
  },
  {
    title: "Tools & Platforms",
    tag: "devops",
    headerIcon: Wrench,
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "AWS", Icon: FaAws, color: "#FF9900" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Jira", Icon: SiJira, color: "#0052CC" },
      { name: "WordPress", Icon: FaWordpress, color: "#21759B" },
    ],
  },
  {
    title: "Generative AI",
    tag: "ai",
    headerIcon: Brain,
    skills: [
      { name: "Generative AI", Icon: SiOpenai, color: "#10A37F" },
      { name: "RAG", Icon: Database as any, color: "#A78BFA" },
      { name: "LangChain", Icon: SiLangchain, color: "#1C3C3C" },
      { name: "LangGraph", Icon: SiLanggraph, color: "#FF6B6B" },
    ],
  },
  {
    title: "AI Tools",
    tag: "ai-native",
    headerIcon: Bot,
    skills: [
      { name: "Claude", Icon: SiClaude, color: "#D97757" },
      { name: "Lovable", Icon: Heart as any, color: "#FF4F8B" },
      { name: "Agent OS", Icon: Sparkles as any, color: "#22D3EE" },
      { name: "Replit", Icon: SiReplit, color: "#F26207" },
      { name: "ChatGPT", Icon: SiOpenai, color: "#10A37F" },
      { name: "DeepSeek", Icon: Sparkles as any, color: "#4D6BFE" },
      { name: "Gemini", Icon: SiGooglegemini, color: "#4285F4" },
    ],
  },
  {
    title: "Coursework",
    tag: "cs fundamentals",
    headerIcon: BookOpen,
    skills: [
      { name: "Data Structures", Icon: Boxes as any, color: "#F472B6" },
      { name: "Algorithms", Icon: Workflow as any, color: "#34D399" },
      { name: "Operating Systems", Icon: Cpu as any, color: "#60A5FA" },
      { name: "DBMS", Icon: Database as any, color: "#FBBF24" },
      { name: "Computer Networks", Icon: Network as any, color: "#A78BFA" },
      { name: "OOPs", Icon: Boxes as any, color: "#F87171" },
      { name: "System Design", Icon: Workflow as any, color: "#22D3EE" },
    ],
  },
];

// DNA-strand floating motion: two interleaved helix waves.
const DnaIcon = ({ skill, index, total }: { skill: Skill; index: number; total: number }) => {
  const params = useMemo(() => {
    const strand = index % 2; // 0 or 1 — two strands of the helix
    const phase = (index / Math.max(total, 1)) * Math.PI * 2;
    const amp = 14; // px
    const seed = index * 9301 + 49297;
    const rnd = (n: number) => (Math.sin(seed + n) + 1) / 2;
    const dir = strand === 0 ? 1 : -1;

    // Sample the sine wave at phase offsets to create a smooth helix loop
    const sample = (t: number) => Math.sin(phase + t) * amp * dir;
    const sampleY = (t: number) => Math.cos(phase + t) * (amp * 0.6) * dir;

    return {
      x: [sample(0), sample(1.2), sample(2.4), sample(3.6), sample(4.8), sample(0)],
      y: [sampleY(0), sampleY(1.2), sampleY(2.4), sampleY(3.6), sampleY(4.8), sampleY(0)],
      duration: 5 + rnd(1) * 2,
      delay: (index * 0.15) % 1.2,
    };
  }, [index, total]);

  const Icon = skill.Icon as IconType;

  return (
    <motion.div
      animate={{ x: params.x, y: params.y }}
      transition={{ duration: params.duration, delay: params.delay, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ x: 0, y: 0, scale: 1.18, transition: { duration: 0.3 } }}
      className="group relative aspect-square rounded-full glass border border-border/50 flex items-center justify-center hover:border-primary/60 cursor-pointer"
      title={skill.name}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity blur-xl rounded-full"
        style={{ background: skill.color }}
      />
      <Icon
        className="h-7 w-7 relative z-10 transition-transform group-hover:scale-110"
        style={{ color: skill.color }}
      />
      <span
        className="absolute left-1/2 bottom-full mb-3 opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 group-hover:[animation:balloon-pop_0.4s_cubic-bezier(0.34,1.56,0.64,1)_forwards] origin-bottom whitespace-nowrap z-30 pointer-events-none"
        style={{ transform: "translateX(-50%)" }}
      >
        <span
          className="relative block px-3 py-1.5 rounded-2xl text-[11px] font-bold text-white shadow-[0_6px_20px_-4px_rgba(0,0,0,0.4)]"
          style={{ background: `linear-gradient(135deg, ${skill.color}, ${skill.color}dd)` }}
        >
          {skill.name}
          {/* Balloon string + knot */}
          <span
            className="absolute left-1/2 -bottom-1 w-2 h-2 rotate-45 -translate-x-1/2"
            style={{ background: skill.color }}
          />
          <span className="absolute left-1/2 top-full mt-1 w-px h-3 bg-foreground/40 -translate-x-1/2" />
        </span>
      </span>
    </motion.div>
  );
};

const Skills = () => (
  <section id="skills" className="section-padding">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        {/* <p className="text-sm font-mono text-primary mb-3">// skills</p> */}
        <h2 className="font-display text-4xl md:text-5xl font-bold">
          My <span className="gradient-text">toolbox</span>
        </h2>
        {/* <p className="text-muted-foreground mt-3 text-sm font-mono">
          <span className="text-primary">tip:</span> icons drift like a DNA strand — hover to lock one in place.
        </p> */}
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {groups.map((g, gi) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.08 }}
            className={`glass-card p-6 glow-on-hover ${g.title === "Coursework" ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-hero flex items-center justify-center shadow-glow">
                  <g.headerIcon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-bold">{g.title}</h3>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-primary px-2 py-1 rounded-full glass border border-primary/20">
                {g.tag}
              </span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-5 gap-y-8 py-4">
              {g.skills.map((s, si) => (
                <DnaIcon key={s.name} skill={s} index={si} total={g.skills.length} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
