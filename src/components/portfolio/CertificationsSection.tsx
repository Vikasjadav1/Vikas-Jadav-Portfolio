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
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Certifications</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-semibold tracking-tight">
            Achievements
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert) => (
            <div key={cert.title} className="stagger-card glass-card-hover p-5 group text-center flex flex-col items-center">
              {cert.image ? (
                <div className="w-16 h-16 rounded-lg overflow-hidden mb-4 border border-border">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                  <Award className="w-4 h-4" />
                </div>
              )}
              <h3 className="font-medium text-sm mb-1">{cert.title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{cert.org}</p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors mt-1"
                >
                  <ExternalLink className="w-3 h-3" /> View Certificate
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
