import { ExternalLink } from "lucide-react";
import aiFoundationImg from "@/assets/certs/ai_foundation.jpeg";
import dataScienceImg from "@/assets/certs/data_science.jpg";
import chatgptPdf from "@/assets/certs/chatgpt.pdf";
import skillsbuildPdf from "@/assets/certs/skillsbuild.pdf";
import lorPdf from "@/assets/certs/lor.pdf";
import offerLetterPdf from "@/assets/certs/offer_letter.pdf";
import chatgpt2Pdf from "@/assets/certs/chatgpt_2.pdf";
import skillsbuild2Pdf from "@/assets/certs/skillsbuild_2.pdf";

const certifications = [
  { title: "AI Foundation", org: "Oracle", image: aiFoundationImg, link: null, emoji: "🤖" },
  { title: "Data Science Professional", org: "Oracle", image: dataScienceImg, link: null, emoji: "📊" },
  { title: "Google Cloud Arcade Facilitator", org: "Google — 2025", image: null, link: null, emoji: "☁️" },
  { title: "ChatGPT From Zero to Hero", org: "Udemy", image: null, link: chatgptPdf, emoji: "💡" },
  { title: "Web Development Fundamentals", org: "IBM SkillsBuild", image: null, link: skillsbuildPdf, emoji: "🌐" },
  { title: "Microsoft Azure Certification", org: "Microsoft", image: null, link: offerLetterPdf, emoji: "🔷" },
  { title: "Campus Ambassador — LOR", org: "EDC IIT Delhi", image: null, link: lorPdf, emoji: "📜" },
  { title: "ChatGPT Advanced", org: "Udemy", image: null, link: chatgpt2Pdf, emoji: "🧠" },
  { title: "SkillsBuild Completion", org: "IBM SkillsBuild", image: null, link: skillsbuild2Pdf, emoji: "🏅" },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="scroll-section section-padding relative">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <span className="fade-up tag-pill mb-4 inline-block">Certifications</span>
          <h2 className="fade-up font-display text-3xl md:text-4xl font-bold tracking-tight">
            <span className="gradient-text">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert) => (
            <div key={cert.title} className="fade-up bento-card text-center flex flex-col items-center">
              {cert.image ? (
                <div className="w-14 h-14 rounded-xl overflow-hidden mb-3 border border-border">
                  <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                </div>
              ) : (
                <span className="text-3xl mb-3">{cert.emoji}</span>
              )}
              <h3 className="font-semibold text-sm mb-1">{cert.title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{cert.org}</p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  <ExternalLink className="w-3 h-3" /> View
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
