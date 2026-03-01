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

const colors = [
  "from-purple-500 to-pink-500",
  "from-pink-500 to-orange-500",
  "from-orange-500 to-yellow-500",
  "from-cyan-500 to-purple-500",
  "from-purple-500 to-pink-500",
  "from-pink-500 to-orange-500",
  "from-orange-500 to-yellow-500",
  "from-cyan-500 to-purple-500",
  "from-purple-500 to-pink-500",
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="scroll-section section-padding relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16">
          <p className="fade-up text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-3">Certifications</p>
          <h2 className="fade-up font-display text-4xl md:text-5xl font-bold tracking-tight">
            <span className="gradient-text">Achievements</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => (
            <div key={cert.title} className="stagger-card glass-card-hover p-5 group text-center flex flex-col items-center relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${colors[i]} opacity-60`} />
              {cert.image ? (
                <div className="w-16 h-16 rounded-xl overflow-hidden mb-4 border border-border shadow-lg">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colors[i]} flex items-center justify-center mb-4 shadow-lg`}>
                  <Award className="w-4 h-4 text-white" />
                </div>
              )}
              <h3 className="font-semibold text-sm mb-1">{cert.title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{cert.org}</p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-primary hover:text-primary/80 transition-colors mt-1 font-medium"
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
