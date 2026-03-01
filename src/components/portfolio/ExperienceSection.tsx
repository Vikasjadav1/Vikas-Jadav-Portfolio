import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Front-End Developer",
    company: "Edunate Foundation — IBM, Virtual",
    duration: "Aug 2025 — Sep 2025",
    color: "from-purple-500 to-pink-500",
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
    color: "from-orange-500 to-yellow-500",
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
          <h2 className="fade-up font-display text-4xl md:text-5xl font-bold tracking-tight">
            My <span className="gradient-text">journey</span>
          </h2>
        </div>

        <div className="relative">
          <div className="timeline-line hidden md:block" />

          <div className="flex flex-col gap-14">
            {experiences.map((exp, i) => (
              <div key={exp.title} className="timeline-item relative">
                <div className="timeline-dot hidden md:block" style={{ top: "24px" }} />

                <div className={`md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                  <div className="glass-card-hover p-6 relative overflow-hidden">
                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${exp.color} opacity-60`} />
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                        <Briefcase className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm">{exp.title}</h3>
                        <p className="text-xs text-muted-foreground">{exp.company}</p>
                      </div>
                    </div>
                    <span className="tag-pill text-[10px] mb-3 inline-block">{exp.duration}</span>
                    <ul className="space-y-1.5 mt-2">
                      {exp.points.map((point, j) => (
                        <li key={j} className="text-muted-foreground text-sm leading-relaxed flex gap-2">
                          <span className="text-primary/60 mt-1.5 flex-shrink-0">•</span>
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
