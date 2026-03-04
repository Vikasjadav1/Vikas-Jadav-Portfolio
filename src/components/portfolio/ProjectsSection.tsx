import { ExternalLink, Github } from "lucide-react";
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
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Projects</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-semibold tracking-tight">
            Selected work
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <div key={project.title} className="stagger-card glass-card-hover p-7 flex flex-col group">
              <div className="w-full h-44 rounded-lg overflow-hidden mb-6 border border-border/30">
                <img
                  src={project.preview}
                  alt={`${project.title} preview`}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
              </div>
              <h3 className="text-lg font-medium mb-2 group-hover:translate-x-1 transition-transform duration-300">
                {project.title}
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
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-outline text-xs !px-4 !py-2 group/btn">
                  <Github className="w-3.5 h-3.5 group-hover/btn:rotate-12 transition-transform duration-300" /> Source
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
