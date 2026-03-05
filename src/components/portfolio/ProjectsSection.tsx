import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import medicalImg from "@/assets/projects/medical-assistant.jpg";
import careerhiveImg from "@/assets/projects/careerhive.jpg";
import codeReviewerImg from "@/assets/projects/code-reviewer.jpg";
import liveChatImg from "@/assets/projects/live-chat.jpg";

const projects = [
  {
    title: "Medical Assistant",
    description: "AI-powered chatbot using Gemini API and ML algorithms to answer medical queries with 90% user satisfaction. Reduced symptom triage time by 30% with automated health guidance.",
    tags: ["Gemini API", "Machine Learning", "React"],
    github: "https://github.com/Vikasjadav1",
    preview: medicalImg,
  },
  {
    title: "CareerHive",
    description: "Career guidance web app offering real-time internship and job listings, along with career guidance and an AI chat assistant. Built with a responsive UI for better user experience.",
    tags: ["React", "Tailwind CSS", "AI Assistant"],
    github: "https://github.com/Vikasjadav1",
    preview: careerhiveImg,
  },
  {
    title: "AI Code Reviewer",
    description: "AI-powered app that analyzes source code and gives improvement suggestions using intelligent code review.",
    tags: ["JavaScript", "Node.js", "AI API"],
    github: "https://github.com/Vikasjadav1",
    preview: codeReviewerImg,
  },
  {
    title: "Live Chat App",
    description: "Real-time chat application with authentication, message storage, and instant messaging via WebSocket.",
    tags: ["Node.js", "Express", "MongoDB", "Socket.io"],
    github: "https://github.com/Vikasjadav1",
    preview: liveChatImg,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-96 h-96 -top-32 -right-32" />
      <div className="floating-orb w-80 h-80 bottom-0 left-0" />
      <div className="dot-pattern w-56 h-56 top-16 left-8 opacity-30" />
      <span className="section-number -top-8 -left-4">03</span>

      <div className="max-w-5xl mx-auto relative">
        <div className="mb-20">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Projects</p>
          <h2 className="fade-up font-display text-4xl md:text-6xl font-semibold tracking-tight">
            Selected work
          </h2>
          <div className="fade-up w-16 h-px bg-foreground/20 mt-6" />
        </div>
        <div className="stagger-container grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div key={project.title} className="stagger-card glass-card-hover p-0 flex flex-col group overflow-hidden">
              {/* Image with overlay */}
              <div className="relative w-full h-52 overflow-hidden">
                <img
                  src={project.preview}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Floating project number */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center border border-border/50">
                  <span className="text-xs font-medium">{String(i + 1).padStart(2, '0')}</span>
                </div>
              </div>

              <div className="p-7 flex flex-col flex-1">
                <h3 className="text-lg font-medium mb-2 group-hover:translate-x-1 transition-transform duration-300 flex items-center gap-2">
                  {project.title}
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-0.5 group-hover:translate-y-0" />
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-pill group-hover:bg-foreground/10 transition-colors duration-300">{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs !px-5 !py-2.5 group/btn">
                    <Github className="w-3.5 h-3.5 group-hover/btn:rotate-12 transition-transform duration-300" /> Source
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
