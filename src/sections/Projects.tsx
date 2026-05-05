import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "PressPulse",
    description:
      "React-based news aggregator that fetches and displays RSS feeds from multiple newspapers — dynamic news cards and an intuitive UI for seamless browsing.",
    tech: ["React", "RSS", "Node.js", "Express"],
    github: "https://github.com/Someshwar28Mishra/PRESS-PULSE",
    live: "https://press-pulse-1.onrender.com/",
    accent: "from-primary to-accent",
  },
  {
    title: "CommTrack",
    description:
      "React-based calendar application with Admin & User modules, notifications and calendar view for managing professional relationships.",
    tech: ["React", "Calendar", "Charts"],
    github: "https://github.com/Someshwar28Mishra/CommTrack",
    live: "https://commtracker.netlify.app/",
    accent: "from-accent to-secondary",
  },
  {
    title: "Code Editor",
    description:
      "Multi-language code editor built with ReactJS and Chakra UI — supports Java, JavaScript, PHP, Python and C# with intuitive menus and buttons.",
    tech: ["React", "Chakra UI", "Piston API"],
    github: "https://github.com/Someshwar28Mishra/CodeEditor",
    live: "https://codeeditor-scwo.onrender.com/codeEditor",
    accent: "from-secondary to-primary",
  },
  {
    title: "Wanderlust",
    description:
      "Rental listings platform where users can upload places. Mapbox for maps, Cloudinary for images and MongoDB for data — built with Node, Express, HTML, CSS.",
    tech: ["Node", "Express", "MongoDB", "Mapbox"],
    github: "https://github.com/Someshwar28Mishra/Wanderlust",
    live: "https://wanderlust-t94q.onrender.com/listings",
    accent: "from-primary to-secondary",
  },
  {
    title: "Todo App",
    description:
      "Todo list app built with React, Context API and Tailwind CSS. Local storage persistence and modular components with efficient state management.",
    tech: ["React", "Context API", "Tailwind"],
    github: "https://github.com/Someshwar28Mishra/Todo-List",
    live: "#",
    accent: "from-accent to-primary",
  },
  {
    title: "Wellness-Wise",
    description:
      "Health recommendation system that analyses user inputs for personalised wellness advice. NLP-based symptom analysis with a friendly interface.",
    tech: ["NLP", "Python", "React"],
    github: "https://github.com/someshwar28mishra",
    live: "#",
    accent: "from-secondary to-accent",
  },
  {
    title: "DSA Visualiser",
    description:
      "Interactive DSA visualiser built with a Python backend and React frontend (vibe-coded with Gemini). Paste any Python code for arrays, hashmaps, trees, graphs and more — and watch it animate step-by-step.",
    tech: ["Python", "React", "Gemini", "Visualisation"],
    github: "https://github.com/Someshwar28Mishra/DSA-Visualiser",
    live: "https://dsa-visualiser-someshwar.vercel.app/",
    accent: "from-accent to-primary",
  },
  {
    title: "AI Interviewer",
    description:
      "AI-powered interview simulator using Gemini API. Generates dynamic questions, evaluates answers in real-time and gives smart, personalised feedback.",
    tech: ["Angular", "TypeScript", "Gemini API"],
    github: "https://github.com/someshwar28mishra",
    live: "#",
    accent: "from-primary to-accent",
  },
];

const Projects = () => (
  <section id="projects" className="section-padding">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        {/* <p className="text-sm font-mono text-primary mb-3">projects</p> */}
        <h2 className="font-display text-4xl md:text-5xl font-bold">
          Things I've <span className="gradient-text">built</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative glass-card p-6 flex flex-col glow-on-hover overflow-hidden"
          >
            <div className={`absolute -top-20 -right-20 h-40 w-40 rounded-full bg-gradient-to-br ${p.accent} opacity-20 group-hover:opacity-40 blur-2xl transition-opacity`} />

            <div className="flex items-start justify-between mb-4 relative">
              <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${p.accent} flex items-center justify-center shadow-glow font-display font-bold text-primary-foreground text-lg`}>
                {p.title[0]}
              </div>
              <div className="flex gap-2">
                <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:text-primary transition-colors">
                  <Github className="h-4 w-4" />
                </a>
                <a href={p.live} target="_blank" rel="noopener noreferrer" aria-label="Live" className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:text-primary transition-colors">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <h3 className="font-display text-xl font-bold mb-2">{p.title}</h3>
            <p className="text-muted-foreground text-sm mb-5 flex-1">{p.description}</p>

            <div className="flex flex-wrap gap-2">
              {p.tech.map(t => (
                <span key={t} className="px-3 py-1 text-xs font-mono rounded-full glass border border-primary/20 text-primary">
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
