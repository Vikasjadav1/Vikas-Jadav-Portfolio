import { GraduationCap, Award, Users, Code2, MapPin } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "B.Tech CS — MIT Ujjain", emoji: "🎓" },
  { icon: Award, label: "Google Cloud Arcade Facilitator 2025", emoji: "☁️" },
  { icon: Users, label: "Campus Ambassador — EDC IIT Delhi 2026", emoji: "🚀" },
  { icon: Code2, label: "Full-Stack Web Development (MERN)", emoji: "💻" },
];

const stats = [
  { value: "10+", label: "Projects" },
  { value: "5+", label: "Certificates" },
  { value: "2+", label: "Years Coding" },
  { value: "3+", label: "Hackathons" },
];

const AboutSection = () => {
  return (
    <section id="about" className="scroll-section section-padding relative">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <span className="fade-up tag-pill mb-4 inline-block">About Me</span>
          <h2 className="fade-up font-display text-3xl md:text-4xl font-bold tracking-tight">
            Turning ideas into <span className="gradient-text">digital reality</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="fade-up md:col-span-2 bento-card">
            <p className="text-muted-foreground leading-[1.8] mb-4">
              I'm a dedicated B.Tech Computer Science student at MIT Ujjain with a strong passion for building
              modern, scalable web applications. I love turning complex problems into simple, beautiful,
              and intuitive solutions.
            </p>
            <p className="text-muted-foreground leading-[1.8] mb-4">
              My journey in tech is driven by curiosity — from crafting pixel-perfect UIs to building
              robust backend systems with the MERN stack.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span className="text-sm text-muted-foreground">Ujjain, Madhya Pradesh, India</span>
            </div>
          </div>

          <div className="fade-up bento-card flex flex-col gap-3">
            {highlights.map((h) => (
              <div key={h.label} className="flex items-start gap-3">
                <span className="text-lg">{h.emoji}</span>
                <p className="text-sm text-foreground/80 leading-snug">{h.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="fade-up bento-card text-center py-6">
              <p className="font-display text-3xl font-bold gradient-text">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
