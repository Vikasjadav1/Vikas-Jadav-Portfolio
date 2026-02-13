import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SkillsSection from "@/components/portfolio/SkillsSection";
import ProjectsSection from "@/components/portfolio/ProjectsSection";
import ContactSection from "@/components/portfolio/ContactSection";
import Footer from "@/components/portfolio/Footer";

const Index = () => {
  useScrollAnimations();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <div className="glow-line" />
      <AboutSection />
      <div className="glow-line" />
      <SkillsSection />
      <div className="glow-line" />
      <ProjectsSection />
      <div className="glow-line" />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
