import { Code, Database, Layout, Palette, Server, Zap } from "lucide-react";

const skills = [
  { icon: Layout, title: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Next.js"] },
  { icon: Server, title: "Backend", items: ["Node.js", "Python", "REST APIs", "GraphQL"] },
  { icon: Database, title: "Database", items: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
  { icon: Code, title: "DevOps", items: ["Docker", "AWS", "CI/CD", "Git"] },
  { icon: Palette, title: "Design", items: ["Figma", "UI/UX", "Responsive", "Motion"] },
  { icon: Zap, title: "Tools", items: ["VS Code", "Postman", "Jira", "Notion"] },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="scroll-section section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="fade-up text-sm font-medium text-primary tracking-wider uppercase">Skills</span>
          <h2 className="fade-up font-heading text-4xl md:text-5xl font-bold mt-3">
            My <span className="text-gradient">Toolkit</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div key={skill.title} className="stagger-card glass-card-hover p-6 group">
              <skill.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="font-heading text-lg font-semibold mb-3">{skill.title}</h3>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground">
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
