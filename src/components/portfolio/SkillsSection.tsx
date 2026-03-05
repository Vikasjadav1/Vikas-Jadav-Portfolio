import { Code, Globe, Wrench, Cpu } from "lucide-react";

const skillCategories = [
  {
    icon: Cpu,
    title: "Programming",
    items: [
      { name: "C", level: 85 },
      { name: "C++", level: 80 },
      { name: "JavaScript", level: 80 },
      { name: "SQL", level: 70 },
      { name: "Python (Basics)", level: 55 },
      { name: "Java (Basics)", level: 55 },
    ],
  },
  {
    icon: Globe,
    title: "Web Development",
    items: [
      { name: "HTML/CSS", level: 90 },
      { name: "React", level: 80 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    icon: Code,
    title: "DSA & CS Fundamentals",
    items: [
      { name: "Data Structures", level: 75 },
      { name: "Algorithms", level: 70 },
      { name: "OOP", level: 75 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    items: [
      { name: "Git & GitHub", level: 85 },
      { name: "Linux", level: 70 },
      { name: "Agile / Scrum", level: 65 },
      { name: "TCP/IP", level: 60 },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-80 h-80 -bottom-20 -left-20" />
      <div className="floating-orb w-64 h-64 top-20 right-0" />
      <div className="dot-pattern w-40 h-40 bottom-10 left-10 opacity-30" />
      <span className="section-number -top-8 right-0">02</span>

      <div className="max-w-5xl mx-auto relative">
        <div className="mb-20">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Skills</p>
          <h2 className="fade-up font-display text-4xl md:text-6xl font-semibold tracking-tight">
            My toolkit
          </h2>
          <div className="fade-up w-16 h-px bg-foreground/20 mt-6" />
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 gap-6">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="stagger-card glass-card-hover p-7 group relative overflow-hidden"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="flex items-center gap-3 mb-7 relative">
                <div className="w-11 h-11 rounded-xl bg-muted flex items-center justify-center group-hover:bg-foreground group-hover:text-background transition-all duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <cat.icon className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-base font-medium tracking-tight">{cat.title}</h3>
              </div>

              <div className="space-y-5 relative">
                {cat.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-foreground/80">{item.name}</span>
                      <span className="text-[11px] text-muted-foreground font-medium tabular-nums">
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-[3px] w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="skill-bar-fill h-full rounded-full bg-foreground/60 group-hover:bg-foreground transition-colors duration-500"
                        data-width={`${item.level}%`}
                        style={{ width: 0 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Corner decoration */}
              <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute top-4 right-4 w-6 h-px bg-foreground/20" />
                <div className="absolute top-4 right-4 h-6 w-px bg-foreground/20" />
              </div>
              <div className="absolute bottom-0 left-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute bottom-4 left-4 w-6 h-px bg-foreground/20" />
                <div className="absolute bottom-4 left-4 h-6 w-px bg-foreground/20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
