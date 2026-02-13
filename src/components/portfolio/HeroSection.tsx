import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo(".hero-tag", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" })
        .fromTo(".hero-title", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.3")
        .fromTo(".hero-sub", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" }, "-=0.4")
        .fromTo(".hero-cta", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.3")
        .fromTo(".hero-glow", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" }, 0);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center section-padding bg-grid overflow-hidden">
      <div className="hero-glow absolute inset-0 bg-radial-glow pointer-events-none" />
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <span className="hero-tag inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase border border-primary/30 text-primary mb-6">
          Full-Stack Developer
        </span>
        <h1 className="hero-title font-heading text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-6">
          Crafting Digital
          <br />
          <span className="text-gradient">Experiences</span>
        </h1>
        <p className="hero-sub text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          I build elegant, performant web applications with modern technologies. 
          Focused on clean architecture and exceptional user experiences.
        </p>
        <div className="hero-cta flex items-center justify-center gap-4">
          <a
            href="#projects"
            className="px-8 py-3.5 rounded-lg font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-lg font-semibold border border-border text-foreground hover:border-primary/50 hover:text-primary transition-colors duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-primary/50 to-transparent" />
      </div>
    </section>
  );
};

export default HeroSection;
