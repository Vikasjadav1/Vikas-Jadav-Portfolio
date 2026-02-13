import { Award, BookOpen, Lightbulb, Users } from "lucide-react";

const highlights = [
  { icon: BookOpen, text: "B.Tech student at MIT Ujjain" },
  { icon: Lightbulb, text: "Passionate about web development & UI/UX" },
  { icon: Award, text: "Google Cloud Arcade Facilitator 2025" },
  { icon: Users, text: "Campus Ambassador – EDC IIT Delhi 2026" },
];

const AboutSection = () => {
  return (
    <section id="about" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-64 h-64 top-10 -right-20" />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="fade-up text-sm font-semibold text-primary tracking-wider uppercase">About Me</span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold mt-3">
            Know Me <span className="text-gradient">Better</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Content */}
          <div>
            <p className="fade-up text-muted-foreground leading-relaxed mb-4">
              I'm a dedicated B.Tech Computer Science student at MIT Ujjain with a strong passion for building 
              modern, scalable web applications. I love turning complex problems into simple, beautiful, 
              and intuitive solutions.
            </p>
            <p className="fade-up text-muted-foreground leading-relaxed mb-4">
              My journey in tech is driven by curiosity — from crafting pixel-perfect UIs to building 
              robust backend systems with the MERN stack. I'm a strong believer in continuous learning 
              and contributing to the developer community.
            </p>
            <p className="fade-up text-muted-foreground leading-relaxed">
              Beyond coding, I actively participate in hackathons, tech events, and mentorship programs 
              to stay ahead in the ever-evolving tech landscape.
            </p>
          </div>

          {/* Highlights */}
          <div className="stagger-container grid grid-cols-1 gap-4">
            {highlights.map((h) => (
              <div key={h.text} className="stagger-card glass-card-hover p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <h.icon className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-sm font-medium">{h.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
