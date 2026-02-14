import { Eye, FileDown } from "lucide-react";

const ResumeSection = () => {
  return (
    <section id="resume" className="scroll-section section-padding relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Resume</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-semibold tracking-tight">
            My resume
          </h2>
        </div>

        <div className="fade-up glass-card p-8">
          <p className="text-muted-foreground text-sm leading-relaxed mb-8">
            View or download my resume to learn more about my experience, skills, and education.
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <a href="#" target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Eye className="w-4 h-4" /> View Resume
            </a>
            <a href="#" download className="btn-outline">
              <FileDown className="w-4 h-4" /> Download PDF
            </a>
          </div>
          <div className="w-full aspect-[8.5/11] rounded-lg bg-muted flex items-center justify-center border border-border">
            <span className="text-muted-foreground text-xs tracking-wide">Resume PDF Preview</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
