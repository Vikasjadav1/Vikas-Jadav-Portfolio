import { Code, Database, Cloud, Wrench, Globe, Cpu } from "lucide-react";

const skillCategories = [
  { icon: Cpu, title: "Programming", items: ["C", "C++", "Java", "DSA"] },
  { icon: Globe, title: "Web", items: ["HTML", "CSS", "JavaScript"] },
  { icon: Code, title: "Backend", items: ["Node.js", "Express"] },
  { icon: Database, title: "Database", items: ["MongoDB"] },
  { icon: Cloud, title: "Cloud", items: ["Microsoft Azure", "Google Cloud"] },
  { icon: Wrench, title: "Tools", items: ["Git", "GitHub", "VS Code"] },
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
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="stagger-card glass-card-hover p-6 group">
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-5 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                <cat.icon className="w-4 h-4" />
              </div>
              <h3 className="text-base font-medium mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span key={item} className="tag-pill">{item}</span>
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
