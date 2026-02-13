import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Frontend Development Intern",
    company: "IBM Edunet Foundation",
    duration: "6 Weeks Internship",
    description: "Worked on frontend development projects, building responsive UIs and learning industry best practices.",
  },
  {
    title: "Cloud Computing Intern",
    company: "Microsoft Azure – Microsoft",
    duration: "1 Month Internship",
    description: "Gained hands-on experience with Microsoft Azure cloud services, deployments, and cloud architecture.",
  },
  {
    title: "Campus Ambassador",
    company: "EDC IIT Delhi",
    duration: "6 Weeks Program",
    description: "Represented EDC IIT Delhi on campus, organized tech events, and fostered entrepreneurial spirit among peers.",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-64 h-64 -top-10 -left-16" />
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <span className="fade-up text-sm font-semibold text-primary tracking-wider uppercase">Experience</span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold mt-3">
            My <span className="text-gradient">Journey</span>
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line - only visible on md+ */}
          <div className="timeline-line hidden md:block" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <div key={exp.title} className="timeline-item relative">
                {/* Dot */}
                <div className="timeline-dot hidden md:block" style={{ top: "24px" }} />

                <div className={`md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
                  <div className="glass-card-hover p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm">{exp.title}</h3>
                        <p className="text-xs text-primary font-medium">{exp.company}</p>
                      </div>
                    </div>
                    <span className="tag-pill text-[10px] mb-3 inline-block">{exp.duration}</span>
                    <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
