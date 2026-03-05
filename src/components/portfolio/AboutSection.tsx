import { Award, Code2, MapPin, GraduationCap, Users } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "Education", text: "B.Tech CS — MIT Ujjain" },
  { icon: Award, label: "Achievement", text: "Google Cloud Arcade Facilitator 2025" },
  { icon: Users, label: "Leadership", text: "Campus Ambassador — EDC IIT Delhi 2026" },
  { icon: Code2, label: "Focus", text: "Full-Stack Web Development (MERN)" },
];

const stats = [
  { value: "10+", label: "Projects Built" },
  { value: "5+", label: "Certifications" },
  { value: "2+", label: "Years Coding" },
  { value: "3+", label: "Hackathons" },
];

const AboutSection = () => {
  return (
    <section id="about" className="scroll-section section-padding relative overflow-hidden">
      {/* Decorative elements */}
      <div className="floating-shape w-72 h-72 top-10 -right-20" />
      <div className="floating-orb w-96 h-96 -bottom-40 -left-40" />
      <div className="dot-pattern w-48 h-48 top-20 right-10 opacity-40" />
      <span className="section-number -top-8 -left-4">01</span>

      <div className="max-w-5xl mx-auto relative">
        <div className="mb-20">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">About</p>
          <h2 className="fade-up font-display text-4xl md:text-6xl font-semibold tracking-tight">
            A bit about me
          </h2>
          <div className="fade-up w-16 h-px bg-foreground/20 mt-6" />
        </div>

        <div className="grid md:grid-cols-5 gap-16 items-start">
          <div className="md:col-span-3 space-y-6">
            <p className="fade-up text-muted-foreground leading-[1.9] text-[15px]">
              I'm a dedicated B.Tech Computer Science student at MIT Ujjain with a strong passion for building
              modern, scalable web applications. I love turning complex problems into simple, beautiful,
              and intuitive solutions.
            </p>
            <p className="fade-up text-muted-foreground leading-[1.9] text-[15px]">
              My journey in tech is driven by curiosity — from crafting pixel-perfect UIs to building
              robust backend systems with the MERN stack. I believe in writing clean, maintainable code
              that solves real-world problems.
            </p>
            <p className="fade-up text-muted-foreground leading-[1.9] text-[15px]">
              Beyond coding, I actively participate in hackathons, tech events, and mentorship programs
              to stay ahead in the ever-evolving tech landscape.
            </p>

            <div className="fade-up flex items-center gap-2 pt-4">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground tracking-wide">Ujjain, Madhya Pradesh, India</span>
            </div>
          </div>

          <div className="md:col-span-2 stagger-container flex flex-col gap-3">
            {highlights.map((h) => (
              <div key={h.text} className="stagger-card glass-card-hover p-5 flex items-start gap-4 group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-foreground group-hover:text-background transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <h.icon className="w-4 h-4 text-foreground group-hover:text-background" />
                </div>
                <div className="relative">
                  <span className="text-[11px] uppercase tracking-widest text-muted-foreground">{h.label}</span>
                  <p className="text-sm font-medium mt-0.5">{h.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="fade-up grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 pt-16 border-t border-border/50">
          {stats.map((s) => (
            <div key={s.label} className="text-center group">
              <p
                className="stat-counter font-display text-4xl md:text-5xl font-semibold tracking-tight group-hover:scale-110 transition-transform duration-300"
                data-value={s.value}
              >
                0{s.value.replace(/[0-9]/g, "")}
              </p>
              <p className="text-xs text-muted-foreground mt-2 tracking-wide uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
