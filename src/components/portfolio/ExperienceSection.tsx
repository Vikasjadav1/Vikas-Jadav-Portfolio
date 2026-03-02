const experiences = [
  {
    title: "Front-End Developer",
    company: "Edunate Foundation — IBM, Virtual",
    duration: "Aug 2025 — Sep 2025",
    emoji: "👨‍💻",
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
    emoji: "🎯",
    points: [
      "Represented IIT Delhi's EDC initiatives and promoted programs among college students.",
      "Guided and engaged 100+ students, handling queries and registrations.",
      "Strengthened leadership, communication, and community engagement skills.",
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="scroll-section section-padding relative">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <span className="fade-up tag-pill mb-4 inline-block">Experience</span>
          <h2 className="fade-up font-display text-3xl md:text-4xl font-bold tracking-tight">
            My <span className="gradient-text">journey</span>
          </h2>
        </div>

        <div className="flex flex-col gap-4">
          {experiences.map((exp) => (
            <div key={exp.title} className="fade-up bento-card">
              <div className="flex items-start gap-4">
                <span className="text-2xl mt-1">{exp.emoji}</span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1">
                    <h3 className="font-display font-semibold text-base">{exp.title}</h3>
                    <span className="tag-pill text-[10px]">{exp.duration}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{exp.company}</p>
                  <ul className="space-y-2">
                    {exp.points.map((point, j) => (
                      <li key={j} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                        <span className="text-primary mt-0.5 flex-shrink-0">›</span>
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
    </section>
  );
};

export default ExperienceSection;
