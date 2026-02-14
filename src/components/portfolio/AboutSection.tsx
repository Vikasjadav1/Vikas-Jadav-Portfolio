import { Award, BookOpen, Lightbulb, Users } from "lucide-react";

const highlights = [
  { icon: BookOpen, text: "B.Tech student at MIT Ujjain" },
  { icon: Lightbulb, text: "Passionate about web development & UI/UX" },
  { icon: Award, text: "Google Cloud Arcade Facilitator 2025" },
  { icon: Users, text: "Campus Ambassador — EDC IIT Delhi 2026" },
];

const AboutSection = () => {
  return (
    <section id="about" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-64 h-64 top-10 -right-20" />
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">About</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-semibold tracking-tight">
            A bit about me
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="fade-up text-muted-foreground leading-[1.8] mb-5">
              I'm a dedicated B.Tech Computer Science student at MIT Ujjain with a strong passion for building
              modern, scalable web applications. I love turning complex problems into simple, beautiful,
              and intuitive solutions.
            </p>
            <p className="fade-up text-muted-foreground leading-[1.8] mb-5">
              My journey in tech is driven by curiosity — from crafting pixel-perfect UIs to building
              robust backend systems with the MERN stack.
            </p>
            <p className="fade-up text-muted-foreground leading-[1.8]">
              Beyond coding, I actively participate in hackathons, tech events, and mentorship programs
              to stay ahead in the ever-evolving tech landscape.
            </p>
          </div>

          <div className="stagger-container flex flex-col gap-3">
            {highlights.map((h) => (
              <div key={h.text} className="stagger-card glass-card-hover p-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                  <h.icon className="w-4 h-4 text-foreground" />
                </div>
                <span className="text-sm">{h.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
