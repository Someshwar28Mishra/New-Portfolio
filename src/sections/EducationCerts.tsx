import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const education = [
  { title: "B.Tech, Computer Science Engineering", sub: "AKTU University", meta: "CGPA: 8.41" },
  { title: "Class XII (Senior Secondary)", sub: "CBSE", meta: "88.6%" },
];

const certs = [
  { title: "Oracle Cloud Infrastructure 2025", sub: "AI Foundations Associate" },
  { title: "AWS Certification", sub: "Coursera" },
];

const Card = ({ icon: Icon, title, sub, meta }: any) => (
  <div className="glass-card p-5 flex gap-4 items-start glow-on-hover">
    <div className="h-11 w-11 rounded-lg bg-gradient-hero flex items-center justify-center shrink-0 shadow-glow">
      <Icon className="h-5 w-5 text-primary-foreground" />
    </div>
    <div className="flex-1">
      <h4 className="font-display font-semibold">{title}</h4>
      <p className="text-sm text-muted-foreground">{sub}</p>
      {meta && <p className="text-xs font-mono text-primary mt-1">{meta}</p>}
    </div>
  </div>
);

const EducationCerts = () => (
  <section id="education" className="section-padding">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        {/* <p className="text-sm font-mono text-primary mb-3">education</p> */}
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Academic <span className="gradient-text">background</span></h2>
        <div className="space-y-4">
          {education.map(e => <Card key={e.title} icon={GraduationCap} {...e} />)}
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}>
        {/* <p className="text-sm font-mono text-primary mb-3">certifications</p> */}
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">Always <span className="gradient-text">learning</span></h2>
        <div className="space-y-4">
          {certs.map(c => <Card key={c.title} icon={Award} {...c} />)}
        </div>
      </motion.div>
    </div>
  </section>
);

export default EducationCerts;
