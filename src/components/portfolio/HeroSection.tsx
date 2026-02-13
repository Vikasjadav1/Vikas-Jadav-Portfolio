import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown, FolderOpen, FileDown } from "lucide-react";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.4 });
      tl.fromTo(".hero-badge", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 })
        .fromTo(".hero-name", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }, "-=0.3")
        .fromTo(".hero-tagline", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.4")
        .fromTo(".hero-desc", { y: 25, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.3")
        .fromTo(".hero-btns", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.2");
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center section-padding animated-gradient-bg overflow-hidden">
      <div className="floating-shape w-72 h-72 -top-20 -left-20" />
      <div className="floating-shape w-96 h-96 -bottom-32 -right-32" />
      <div className="floating-shape w-52 h-52 top-1/3 right-1/4" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <span className="hero-badge inline-block px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase tag-pill mb-6">
          Welcome to my Portfolio
        </span>
        <h1 className="hero-name text-5xl md:text-7xl lg:text-8xl font-extrabold leading-tight tracking-tight mb-4">
          Hi, I'm{" "}
          <span className="text-gradient">Vikas Jadav</span>
        </h1>
        <p className="hero-tagline text-lg md:text-2xl font-medium text-primary mb-4">
          Frontend Developer | MERN Stack Learner
        </p>
        <p className="hero-desc text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          A passionate B.Tech student building modern web applications with clean code, 
          beautiful interfaces, and a relentless drive to learn and grow.
        </p>
        <div className="hero-btns flex flex-wrap items-center justify-center gap-4">
          <a href="#projects" className="btn-primary">
            <FolderOpen className="w-4 h-4" />
            View Projects
          </a>
          <a href="#resume" className="btn-outline">
            <FileDown className="w-4 h-4" />
            Download Resume
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
        <ArrowDown className="w-5 h-5" />
      </div>
    </section>
  );
};

export default HeroSection;
