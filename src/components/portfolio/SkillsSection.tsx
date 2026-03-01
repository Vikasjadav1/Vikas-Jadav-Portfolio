import { Code, Globe, Wrench, Cpu } from "lucide-react";

const skillCategories = [
  {
    icon: Cpu,
    title: "Programming",
    color: "from-purple-500 to-pink-500",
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
    color: "from-pink-500 to-orange-500",
    items: [
      { name: "HTML/CSS", level: 90 },
      { name: "React", level: 80 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    icon: Code,
    title: "DSA & CS Fundamentals",
    color: "from-orange-500 to-yellow-500",
    items: [
      { name: "Data Structures", level: 75 },
      { name: "Algorithms", level: 70 },
      { name: "OOP", level: 75 },
    ],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    color: "from-cyan-500 to-purple-500",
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
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Skills</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-bold tracking-tight">
            My <span className="gradient-text">toolkit</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 gap-5">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="stagger-card glass-card-hover p-6 group relative overflow-hidden"
            >
              {/* Color accent */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${cat.color} opacity-60`} />
              
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center shadow-lg`}>
                  <cat.icon className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-base font-semibold tracking-tight">{cat.title}</h3>
              </div>

              <div className="space-y-4">
                {cat.items.map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-foreground/80">{item.name}</span>
                      <span className="text-[11px] text-muted-foreground font-semibold tabular-nums">
                        {item.level}%
                      </span>
                    </div>
                    <div className="h-[4px] w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${cat.color} transition-all duration-700`}
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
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
