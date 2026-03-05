import { Briefcase, ArrowRight } from "lucide-react";

const experiences = [
  {
    title: "Front-End Developer",
    company: "Edunate Foundation — IBM, Virtual",
    duration: "Aug 2025 — Sep 2025",
    points: [
      "Delivered key UI features in Agile sprints, reducing development cycle time by 20%.",
      "Secured routes with React Router + Context API, improving access control by 25%.",
      "Implemented conditional rendering, enhancing UX and security for 100% of sessions.",
    ],
  },
  {
    title: "Campus Ambassador — EDC",
    company: "IIT Delhi, Virtual",
    duration: "Dec 2025 — Feb 2026",
    points: [
      "Represented IIT Delhi's EDC initiatives and promoted programs among college students.",
      "Guided and engaged 100+ students, handling queries and registrations.",
      "Strengthened leadership, communication, and community engagement skills.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-72 h-72 top-0 -right-20" />
      <div className="floating-orb w-80 h-80 -bottom-32 left-1/4" />
      <div className="dot-pattern w-48 h-48 bottom-20 right-10 opacity-30" />
      <span className="section-number -top-8 right-0">04</span>

      <div className="max-w-4xl mx-auto relative">
        <div className="mb-20">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Experience</p>
          <h2 className="fade-up font-display text-4xl md:text-6xl font-semibold tracking-tight">
            My journey
          </h2>
          <div className="fade-up w-16 h-px bg-foreground/20 mt-6" />
        </div>

        <div className="relative">
          <div className="timeline-line hidden md:block" />

          <div className="flex flex-col gap-16">
            {experiences.map((exp, i) => (
              <div key={exp.title} className="timeline-item relative">
                <div className="timeline-dot hidden md:block" style={{ top: "24px" }} />

                <div className={`md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                  <div className="glass-card-hover p-7 group relative overflow-hidden">
                    {/* Hover gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="flex items-center gap-3 mb-4 relative">
                      <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 group-hover:bg-foreground group-hover:text-background transition-all duration-500">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-medium text-sm">{exp.title}</h3>
                        <p className="text-xs text-muted-foreground">{exp.company}</p>
                      </div>
                    </div>
                    <span className="tag-pill text-[10px] mb-4 inline-block">{exp.duration}</span>
                    <ul className="space-y-2.5 mt-3 relative">
                      {exp.points.map((point, j) => (
                        <li key={j} className="text-muted-foreground text-sm leading-relaxed flex gap-3">
                          <ArrowRight className="w-3 h-3 text-foreground/30 mt-1.5 flex-shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
