import { Briefcase } from "lucide-react";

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
      <div className="max-w-4xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Experience</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-semibold tracking-tight">
            My journey
          </h2>
        </div>

        <div className="relative">
          <div className="timeline-line hidden md:block" />

          <div className="flex flex-col gap-14">
            {experiences.map((exp, i) => (
              <div key={exp.title} className="timeline-item relative">
                <div className="timeline-dot hidden md:block" style={{ top: "24px" }} />

                <div className={`md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                  <div className="glass-card-hover p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-4 h-4 text-foreground" />
                      </div>
                      <div>
                        <h3 className="font-medium text-sm">{exp.title}</h3>
                        <p className="text-xs text-muted-foreground">{exp.company}</p>
                      </div>
                    </div>
                    <span className="tag-pill text-[10px] mb-3 inline-block">{exp.duration}</span>
                    <ul className="space-y-1.5 mt-2">
                      {exp.points.map((point, j) => (
                        <li key={j} className="text-muted-foreground text-sm leading-relaxed flex gap-2">
                          <span className="text-foreground/40 mt-1.5 flex-shrink-0">•</span>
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
