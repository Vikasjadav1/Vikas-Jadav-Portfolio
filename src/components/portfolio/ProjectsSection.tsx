import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "AI Code Reviewer",
    description: "AI-powered app that analyzes source code and gives improvement suggestions using intelligent code review.",
    tags: ["JavaScript", "Node.js", "AI API"],
  },
  {
    title: "Live Chat App",
    description: "Real-time chat application with authentication, message storage, and instant messaging via WebSocket.",
    tags: ["Node.js", "Express", "MongoDB", "Socket.io"],
  },
  {
    title: "Uber Clone",
    description: "Ride booking UI inspired by Uber with clean design, responsive layouts, and interactive components.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "CareerHive",
    description: "Platform for discovering latest jobs and internships with search, filters, and a modern user interface.",
    tags: ["MERN Stack"],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-72 h-72 top-20 -right-16" />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="fade-up text-sm font-semibold text-primary tracking-wider uppercase">Projects</span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold mt-3">
            Featured <span className="text-gradient">Work</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="stagger-card glass-card-hover p-7 flex flex-col group">
              {/* Placeholder image area */}
              <div className="w-full h-40 rounded-lg bg-muted mb-5 flex items-center justify-center overflow-hidden">
                <span className="text-muted-foreground text-sm">Project Preview</span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <a href="#" className="btn-primary !px-5 !py-2.5 text-xs">
                  <ExternalLink className="w-3.5 h-3.5" /> Live Demo
                </a>
                <a href="#" className="btn-outline !px-5 !py-2.5 text-xs">
                  <Github className="w-3.5 h-3.5" /> GitHub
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
