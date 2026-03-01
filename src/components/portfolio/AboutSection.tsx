import { Award, Code2, MapPin, GraduationCap, Users } from "lucide-react";

const highlights = [
  { icon: GraduationCap, label: "Education", text: "B.Tech CS — MIT Ujjain", color: "from-purple-500 to-pink-500" },
  { icon: Award, label: "Achievement", text: "Google Cloud Arcade Facilitator 2025", color: "from-pink-500 to-orange-500" },
  { icon: Users, label: "Leadership", text: "Campus Ambassador — EDC IIT Delhi 2026", color: "from-orange-500 to-yellow-500" },
  { icon: Code2, label: "Focus", text: "Full-Stack Web Development (MERN)", color: "from-cyan-500 to-purple-500" },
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
      <div className="floating-shape w-64 h-64 top-10 -right-20" />
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">About</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-bold tracking-tight">
            A bit <span className="gradient-text">about me</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-16 items-start">
          <div className="md:col-span-3 space-y-5">
            <p className="fade-up text-muted-foreground leading-[1.8]">
              I'm a dedicated B.Tech Computer Science student at MIT Ujjain with a strong passion for building
              modern, scalable web applications. I love turning complex problems into simple, beautiful,
              and intuitive solutions.
            </p>
            <p className="fade-up text-muted-foreground leading-[1.8]">
              My journey in tech is driven by curiosity — from crafting pixel-perfect UIs to building
              robust backend systems with the MERN stack. I believe in writing clean, maintainable code
              that solves real-world problems.
            </p>
            <p className="fade-up text-muted-foreground leading-[1.8]">
              Beyond coding, I actively participate in hackathons, tech events, and mentorship programs
              to stay ahead in the ever-evolving tech landscape.
            </p>

            <div className="fade-up flex items-center gap-2 pt-2">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs text-muted-foreground tracking-wide">Ujjain, Madhya Pradesh, India</span>
            </div>
          </div>

          <div className="md:col-span-2 stagger-container flex flex-col gap-3">
            {highlights.map((h) => (
              <div key={h.text} className="stagger-card glass-card-hover p-4 flex items-start gap-4 relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${h.color} opacity-60`} />
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${h.color} flex items-center justify-center flex-shrink-0 mt-0.5 shadow-lg`}>
                  <h.icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-muted-foreground">{h.label}</span>
                  <p className="text-sm font-semibold mt-0.5">{h.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="fade-up grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-border/50">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl md:text-4xl font-bold tracking-tight gradient-text">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1 tracking-wide uppercase">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
