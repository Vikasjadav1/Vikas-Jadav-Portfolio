import { Award } from "lucide-react";
import aiFoundationImg from "@/assets/certs/ai_foundation.jpeg";
import dataScienceImg from "@/assets/certs/data_science.jpg";

const certifications = [
  { title: "AI Foundation", org: "Oracle", image: aiFoundationImg },
  { title: "Data Science Professional", org: "Oracle", image: dataScienceImg },
  { title: "Google Cloud Arcade Facilitator", org: "Google — Session 1, 2025", image: null },
  { title: "ChatGPT From Zero to Hero", org: "Udemy", image: null },
  { title: "Web Development Fundamentals", org: "Online Certification", image: null },
  { title: "Microsoft Azure Certification", org: "Microsoft", image: null },
  { title: "Campus Ambassador — LOR", org: "EDC IIT Delhi", image: null },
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
            <div key={cert.title} className="stagger-card glass-card-hover p-6 group text-center relative overflow-hidden">
              {cert.image && (
                <img
                  src={cert.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover opacity-[0.06] dark:opacity-[0.08] pointer-events-none"
                />
              )}
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mx-auto mb-4 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="font-medium text-sm mb-1">{cert.title}</h3>
                <p className="text-xs text-muted-foreground">{cert.org}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
