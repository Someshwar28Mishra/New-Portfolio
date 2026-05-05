import { motion } from "framer-motion";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Globe } from "lucide-react";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(5, "Message too short").max(1000),
});

const contactInfo = [
  { icon: Mail, label: "Email", value: "mishrasomeshwar8127@gmail.com", href: "mailto:mishrasomeshwar8127@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 92649 05176", href: "tel:+919264905176" },
  { icon: MapPin, label: "Location", value: "Noida, U.P, India", href: "#" },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach(i => { errs[i.path[0] as string] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);
    setTimeout(() => {
      toast({ title: "Message sent! ✨", description: "Thanks for reaching out — I'll get back to you soon." });
      setForm({ name: "", email: "", message: "" });
      setLoading(false);
    }, 700);
  };

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          {/* <p className="text-sm font-mono text-primary mb-3">contact</p> */}
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold mb-4">
            Let's <span className="gradient-text">build</span> together
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Got an idea, project, or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactInfo.map(c => (
              <a
                key={c.label}
                href={c.href}
                className="glass-card p-4 sm:p-5 flex gap-3 sm:gap-4 items-center glow-on-hover"
              >
                <div className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 rounded-xl bg-gradient-hero flex items-center justify-center shadow-glow">
                  <c.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-mono text-primary">{c.label}</p>
                  <p className="font-medium text-sm sm:text-base truncate">{c.value}</p>
                </div>
              </a>
            ))}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { icon: Github, href: "https://github.com/someshwar28mishra" },
                { icon: Linkedin, href: "https://linkedin.com/in/someshwar-mishra" },
                // { icon: Globe, href: "https://someshwar28mishra.github.io/Portfolio/" },
                { icon: SiLeetcode, href: "https://leetcode.com/u/_someshwar-28/" },
                { icon: SiGeeksforgeeks, href: "https://www.geeksforgeeks.org/profile/mishrasomep2vt" },
              ].map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl glass flex items-center justify-center hover:shadow-neon hover:-translate-y-1 transition-all">
                  <s.icon className="h-5 w-5 text-primary" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={onSubmit}
            className="glass-card p-5 sm:p-6 md:p-8 space-y-4"
          >
            <div>
              <Input
                placeholder="Your name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                maxLength={100}
                className="bg-background/50 border-border h-12"
              />
              {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
            </div>
            <div>
              <Input
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                maxLength={255}
                className="bg-background/50 border-border h-12"
              />
              {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
            </div>
            <div>
              <Textarea
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                maxLength={1000}
                rows={5}
                className="bg-background/50 border-border resize-none"
              />
              {errors.message && <p className="text-xs text-destructive mt-1">{errors.message}</p>}
            </div>
            <Button type="submit" disabled={loading} size="lg" className="w-full bg-gradient-hero hover:opacity-90 text-primary-foreground shadow-glow rounded-xl group">
              {loading ? "Sending..." : <>Send Message <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" /></>}
            </Button>
          </motion.form>
        </div>

        <footer className="text-center text-sm text-muted-foreground mt-20 pt-8 border-t border-border">
          <p>Designed & built with <span className="text-primary">♥</span> by Someshwar Mishra · © {new Date().getFullYear()}</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
