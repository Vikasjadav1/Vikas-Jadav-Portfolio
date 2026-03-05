import { Award, ExternalLink } from "lucide-react";
import aiFoundationImg from "@/assets/certs/ai_foundation.jpeg";
import dataScienceImg from "@/assets/certs/data_science.jpg";
import chatgptPdf from "@/assets/certs/chatgpt.pdf";
import skillsbuildPdf from "@/assets/certs/skillsbuild.pdf";
import lorPdf from "@/assets/certs/lor.pdf";
import offerLetterPdf from "@/assets/certs/offer_letter.pdf";
import chatgpt2Pdf from "@/assets/certs/chatgpt_2.pdf";
import skillsbuild2Pdf from "@/assets/certs/skillsbuild_2.pdf";

const certifications = [
  { title: "AI Foundation", org: "Oracle", image: aiFoundationImg, link: null },
  { title: "Data Science Professional", org: "Oracle", image: dataScienceImg, link: null },
  { title: "Google Cloud Arcade Facilitator", org: "Google — Session 1, 2025", image: null, link: null },
  { title: "ChatGPT From Zero to Hero", org: "Udemy", image: null, link: chatgptPdf },
  { title: "Web Development Fundamentals", org: "IBM SkillsBuild", image: null, link: skillsbuildPdf },
  { title: "Microsoft Azure Certification", org: "Microsoft", image: null, link: offerLetterPdf },
  { title: "Campus Ambassador — LOR", org: "EDC IIT Delhi", image: null, link: lorPdf },
  { title: "ChatGPT Advanced", org: "Udemy", image: null, link: chatgpt2Pdf },
  { title: "SkillsBuild Completion", org: "IBM SkillsBuild", image: null, link: skillsbuild2Pdf },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-80 h-80 -top-20 -left-20" />
      <div className="floating-orb w-72 h-72 bottom-10 right-0" />
      <div className="dot-pattern w-44 h-44 top-16 right-16 opacity-30" />
      <span className="section-number -top-8 -left-4">05</span>

      <div className="max-w-5xl mx-auto relative">
        <div className="mb-20">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Certifications</p>
          <h2 className="fade-up font-display text-4xl md:text-6xl font-semibold tracking-tight">
            Achievements
          </h2>
          <div className="fade-up w-16 h-px bg-foreground/20 mt-6" />
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <div key={cert.title} className="stagger-card glass-card-hover p-6 group text-center flex flex-col items-center relative overflow-hidden">
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {cert.image ? (
                <div className="w-16 h-16 rounded-xl overflow-hidden mb-5 border border-border group-hover:scale-110 transition-transform duration-500 relative">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-5 group-hover:bg-foreground group-hover:text-background transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 relative">
                  <Award className="w-5 h-5" />
                </div>
              )}
              <h3 className="font-medium text-sm mb-1.5 relative">{cert.title}</h3>
              <p className="text-xs text-muted-foreground mb-3 relative">{cert.org}</p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-foreground transition-colors mt-1 relative group/link"
                >
                  <ExternalLink className="w-3 h-3 group-hover/link:rotate-12 transition-transform duration-300" /> View Certificate
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
