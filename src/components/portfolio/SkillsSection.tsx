const skillCategories = [
  {
    title: "Languages",
    emoji: "⚡",
    items: ["C", "C++", "JavaScript", "SQL", "Python", "Java"],
  },
  {
    title: "Web Development",
    emoji: "🌐",
    items: ["HTML/CSS", "React", "Tailwind CSS", "Node.js", "Express"],
  },
  {
    title: "CS Fundamentals",
    emoji: "🧠",
    items: ["Data Structures", "Algorithms", "OOP", "DBMS"],
  },
  {
    title: "Tools & Platforms",
    emoji: "🛠️",
    items: ["Git & GitHub", "Linux", "Agile/Scrum", "MongoDB", "TCP/IP"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="scroll-section section-padding relative">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <span className="fade-up tag-pill mb-4 inline-block">Skills</span>
          <h2 className="fade-up font-display text-3xl md:text-4xl font-bold tracking-tight">
            My <span className="gradient-text">toolkit</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="fade-up bento-card">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.emoji}</span>
                <h3 className="font-display text-base font-semibold">{cat.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-muted text-foreground/80 border border-border hover:border-primary/30 hover:bg-primary/5 transition-colors duration-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
