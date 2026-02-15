import { Code, Database, Cloud, Wrench, Globe, Cpu } from "lucide-react";

const skillCategories = [
  {
    icon: Cpu,
    title: "Programming",
    items: [
      { name: "C", level: 85 },
      { name: "C++", level: 80 },
      { name: "Java", level: 75 },
      { name: "DSA", level: 70 },
    ],
  },
  {
    icon: Globe,
    title: "Web",
    items: [
      { name: "HTML", level: 90 },
      { name: "CSS", level: 85 },
      { name: "JavaScript", level: 80 },
    ],
  },
  {
    icon: Code,
    title: "Backend",
    items: [
      { name: "Node.js", level: 75 },
      { name: "Express", level: 70 },
    ],
  },
  {
    icon: Database,
    title: "Database",
    items: [{ name: "MongoDB", level: 70 }],
  },
  {
    icon: Cloud,
    title: "Cloud",
    items: [
      { name: "Microsoft Azure", level: 65 },
      { name: "Google Cloud", level: 60 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools",
    items: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 85 },
      { name: "VS Code", level: 90 },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-80 h-80 -bottom-20 -left-20" />
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Skills</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-semibold tracking-tight">
            My toolkit
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="stagger-card glass-card-hover p-6 group relative"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                  <cat.icon className="w-4 h-4" />
                </div>
                <h3 className="text-base font-medium tracking-tight">{cat.title}</h3>
              </div>

              {/* Skill bars */}
              <div className="space-y-4">
                {cat.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-foreground/80">{item.name}</span>
                      <span className="text-[11px] text-muted-foreground font-medium tabular-nums">
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-[3px] w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-foreground/70 group-hover:bg-foreground transition-colors duration-500"
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Subtle corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div
                  className="absolute top-3 right-3 w-5 h-px bg-foreground/20"
                />
                <div
                  className="absolute top-3 right-3 h-5 w-px bg-foreground/20"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
