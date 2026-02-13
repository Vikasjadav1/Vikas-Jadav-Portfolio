import { Award } from "lucide-react";

const certifications = [
  { title: "AI Foundation", org: "Oracle" },
  { title: "Data Science Professional", org: "Oracle" },
  { title: "Google Cloud Arcade Facilitator", org: "Google – Session 1, 2025" },
  { title: "ChatGPT From Zero to Hero", org: "Udemy" },
  { title: "Web Development Fundamentals", org: "Online Certification" },
  { title: "Microsoft Azure Certification", org: "Microsoft" },
  { title: "Campus Ambassador – LOR", org: "EDC IIT Delhi" },
];

const CertificationsSection = () => {
  return (
    <section id="certifications" className="scroll-section section-padding relative overflow-hidden">
      <div className="floating-shape w-72 h-72 -bottom-16 -right-16" />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="fade-up text-sm font-semibold text-primary tracking-wider uppercase">Certifications</span>
          <h2 className="fade-up text-4xl md:text-5xl font-bold mt-3">
            Achievements & <span className="text-gradient">Certificates</span>
          </h2>
        </div>
        <div className="stagger-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert) => (
            <div key={cert.title} className="stagger-card glass-card-hover p-6 group text-center">
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="font-semibold text-sm mb-1">{cert.title}</h3>
              <p className="text-xs text-muted-foreground">{cert.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
