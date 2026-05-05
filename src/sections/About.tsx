import { motion } from "framer-motion";
import { Code2, Brain, Rocket } from "lucide-react";

const highlights = [
  { icon: Code2, title: "Frontend Expert", text: "React, Angular & modern web stacks" },
  { icon: Brain, title: "AI Enthusiast", text: "Exploring LLMs and intelligent UIs" },
  { icon: Rocket, title: "Performance", text: "Scalable, fast & user-friendly apps" },
];

const About = () => (
  <section id="about" className="section-padding">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* <p className="text-sm font-mono text-primary mb-3">about me</p> */}
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">
          A passionate <span className="gradient-text">developer</span> crafting<br />digital experiences.
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            I'm a <span className="text-foreground font-semibold">Software Engineer</span> who builds smooth, high-performance web applications using React and modern technologies.
      I also develop scalable backend systems with Node.js and FastAPI, focusing on performance, reliability, and clean architecture.
          </p>
          <p>
            I love bridging the gap between <span className="text-foreground font-semibold">design and engineering</span>,
            obsessing over performance, accessibility and pixel-perfect interactions.
          </p>
          <p>
            Currently exploring the intersection of <span className="gradient-text font-semibold">AI and full-stack development</span>,
            building tools that feel intelligent, fast and delightful.
          </p>
        </motion.div>

        <div className="grid gap-4">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 flex gap-4 glow-on-hover"
            >
              <div className="h-12 w-12 rounded-xl bg-gradient-hero flex items-center justify-center shrink-0 shadow-glow">
                <h.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg mb-1">{h.title}</h3>
                <p className="text-muted-foreground text-sm">{h.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
