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
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="fade-up text-sm font-semibold text-primary tracking-wider uppercase">Skills</span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold mt-3">
            My <span className="text-gradient">Toolkit</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat) => (
            <div key={cat.title} className="stagger-card glass-card-hover p-6 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <cat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{cat.title}</h3>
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
