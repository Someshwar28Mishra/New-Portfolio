import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const items = [
  {
    company: "Palat RestoLabs",
    role: "Software Engineer",
    type: "Full-time",
    location: "Noida, Uttar Pradesh, India · On-site",
    period: "Oct 2025 – Present",
    points: [
      "Building production-grade apps with Ionic Framework and AngularJS",
      "Designing reusable component architecture for scalable delivery",
      "Driving performance, stability and developer experience improvements",
    ],
  },
  {
    company: "Palat RestoLabs",
    role: "Engineering Intern",
    type: "Internship",
    location: "Noida, Uttar Pradesh, India · On-site",
    period: "Jun 2025 – Sep 2025 · 4 mos",
    points: [
      "Shipped features across the stack using Ionic Framework and AngularJS",
      "Integrated maps & geospatial features (Google Maps, Leaflet, Mapbox)",
      "Resolved critical bugs and improved overall app performance",
    ],
  },
  {
    company: "Centre for Railway Information Systems (CRIS)",
    role: "Frontend Intern",
    type: "Internship",
    location: "Delhi, India · On-site",
    period: "Sep 2024 – Oct 2024 · 2 mos",
    points: [
      "Developed live train tracking with React + Material UI",
      "Implemented polylines for tracking multiple trains simultaneously",
      "Improved train visibility on the map by 40%",
      "Optimised assets & rendering, reducing load time by 20%",
    ],
  },
];

const Experience = () => (
  <section id="experience" className="section-padding">
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-14"
      >
        {/* <p className="text-sm font-mono text-primary mb-3">experience</p> */}
        <h2 className="font-display text-4xl md:text-5xl font-bold">
          Where I've <span className="gradient-text">worked</span>
        </h2>
      </motion.div>

      <div className="relative">
        <div className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-secondary opacity-50" />
        <div className="space-y-10">
          {items.map((it, i) => (
            <motion.div
              key={`${it.company}-${it.role}-${it.period}`}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-14 md:pl-20"
            >
              <div className="absolute left-0 top-1 h-9 w-9 md:h-12 md:w-12 rounded-full bg-gradient-hero flex items-center justify-center shadow-glow">
                <Briefcase className="h-4 w-4 md:h-5 md:w-5 text-primary-foreground" />
              </div>
              <div className="glass-card p-6 md:p-8 glow-on-hover">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h3 className="font-display text-xl md:text-2xl font-bold">
                    {it.role}
                    <span className="ml-2 align-middle text-[10px] font-mono uppercase tracking-widest text-primary px-2 py-1 rounded-full glass border border-primary/20">
                      {it.type}
                    </span>
                  </h3>
                  <span className="text-sm font-mono text-primary">{it.period}</span>
                </div>
                <p className="text-muted-foreground font-medium">{it.company}</p>
                <p className="text-xs text-muted-foreground/70 mb-4">{it.location}</p>
                <ul className="space-y-2">
                  {it.points.map(p => (
                    <li key={p} className="flex gap-3 text-muted-foreground">
                      <span className="text-primary mt-1.5 shrink-0">▹</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
