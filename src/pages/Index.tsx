import { useState, useEffect } from "react";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import { useTheme } from "@/hooks/useTheme";
import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ResumeSection from "@/components/portfolio/ResumeSection";
import ExperienceSection from "@/components/portfolio/ExperienceSection";
import CertificationsSection from "@/components/portfolio/CertificationsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import GitHubSection from "@/components/portfolio/GitHubSection";
import Footer from "@/components/portfolio/Footer";

const sectionIds = ["home", "about", "skills", "projects", "resume", "experience", "certifications", "github", "contact"];

const Index = () => {
  const { dark, toggle } = useTheme();
  const [activeSection, setActiveSection] = useState("home");

  useScrollAnimations();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background transition-colors duration-500">
      <div className="scroll-progress-bar" style={{ transform: "scaleX(0)" }} />

      <Navbar dark={dark} toggleTheme={toggle} activeSection={activeSection} />
      <HeroSection />
      <div className="glow-line" />
      <AboutSection />
      <div className="glow-line" />
      <SkillsSection />
      <div className="glow-line" />
      <ProjectsSection />
      <div className="glow-line" />
      <ResumeSection />
      <div className="glow-line" />
      <ExperienceSection />
      <div className="glow-line" />
      <CertificationsSection />
      <div className="glow-line" />
      <GitHubSection />
      <div className="glow-line" />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
