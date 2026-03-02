import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Medical Assistant",
    description: "AI-powered chatbot using Gemini API and ML algorithms to answer medical queries with 90% user satisfaction.",
    tags: ["Gemini API", "Machine Learning", "React"],
    github: "https://github.com/Vikasjadav1",
    emoji: "🏥",
  },
  {
    title: "CareerHive",
    description: "Career guidance web app with real-time internship listings, career guidance and an AI chat assistant.",
    tags: ["React", "Tailwind CSS", "AI Assistant"],
    github: "https://github.com/Vikasjadav1",
    emoji: "💼",
  },
  {
    title: "AI Code Reviewer",
    description: "AI-powered app that analyzes source code and gives improvement suggestions using intelligent code review.",
    tags: ["JavaScript", "Node.js", "AI API"],
    github: "https://github.com/Vikasjadav1",
    emoji: "🔍",
  },
  {
    title: "Live Chat App",
    description: "Real-time chat application with authentication, message storage, and instant messaging via WebSocket.",
    tags: ["Node.js", "Express", "MongoDB", "Socket.io"],
    github: "https://github.com/Vikasjadav1",
    emoji: "💬",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-section section-padding relative">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <span className="fade-up tag-pill mb-4 inline-block">Projects</span>
          <h2 className="fade-up font-display text-3xl md:text-4xl font-bold tracking-tight">
            Selected <span className="gradient-text">work</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div key={project.title} className="fade-up bento-card group flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{project.emoji}</span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
              </div>

              <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-pill text-[11px]">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
