import { Github, Sparkles } from "lucide-react";

const projects = [
  {
    title: "Medical Assistant",
    description: "AI-powered chatbot using Gemini API and ML algorithms to answer medical queries with 90% user satisfaction. Reduced symptom triage time by 30% with automated health guidance.",
    tags: ["Gemini API", "Machine Learning", "React"],
    github: "https://github.com/Vikasjadav1",
    accent: "from-purple-500 to-pink-500",
  },
  {
    title: "CareerHive",
    description: "Career guidance web app offering real-time internship and job listings, along with career guidance and an AI chat assistant. Built with a responsive UI for better user experience.",
    tags: ["React", "Tailwind CSS", "AI Assistant"],
    github: "https://github.com/Vikasjadav1",
    accent: "from-pink-500 to-orange-500",
  },
  {
    title: "AI Code Reviewer",
    description: "AI-powered app that analyzes source code and gives improvement suggestions using intelligent code review.",
    tags: ["JavaScript", "Node.js", "AI API"],
    github: "https://github.com/Vikasjadav1",
    accent: "from-orange-500 to-yellow-500",
  },
  {
    title: "Live Chat App",
    description: "Real-time chat application with authentication, message storage, and instant messaging via WebSocket.",
    tags: ["Node.js", "Express", "MongoDB", "Socket.io"],
    github: "https://github.com/Vikasjadav1",
    accent: "from-cyan-500 to-purple-500",
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-section section-padding relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Projects</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-bold tracking-tight">
            Selected <span className="gradient-text">work</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div key={project.title} className="stagger-card glass-card-hover p-7 flex flex-col group overflow-hidden relative">
              {/* Top color accent */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${project.accent} opacity-60`} />
              
              <div className={`w-full h-40 rounded-xl bg-gradient-to-br ${project.accent} mb-6 flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity duration-500`}>
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs !px-4 !py-2">
                  <Github className="w-3.5 h-3.5" /> Source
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
