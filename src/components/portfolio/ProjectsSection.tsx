import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory, Stripe payments, and an admin dashboard.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
  },
  {
    title: "Analytics Dashboard",
    description: "Real-time data visualization dashboard with customizable widgets and role-based access control.",
    tags: ["Next.js", "D3.js", "Redis", "WebSocket"],
  },
  {
    title: "Social Media App",
    description: "A modern social platform with real-time messaging, stories, and AI-powered content moderation.",
    tags: ["React Native", "Firebase", "Python", "ML"],
  },
  {
    title: "Dev Workflow Tool",
    description: "CLI and web tool to automate development workflows, code reviews, and deployment pipelines.",
    tags: ["TypeScript", "Docker", "GitHub API", "AWS"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-section section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="fade-up text-sm font-medium text-primary tracking-wider uppercase">Projects</span>
          <h2 className="fade-up font-heading text-4xl md:text-5xl font-bold mt-3">
            Featured <span className="text-gradient">Work</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="stagger-card glass-card-hover p-8 flex flex-col group">
              <h3 className="font-heading text-xl font-semibold mb-3 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 text-xs rounded-full border border-primary/20 text-primary">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                  <Github className="w-5 h-5" />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
