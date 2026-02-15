import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown, ArrowRight, FileDown } from "lucide-react";
import profileImg from "@/assets/profile.png";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo(".hero-label", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
        .fromTo(".hero-name", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.3")
        .fromTo(".hero-tagline", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.4")
        .fromTo(".hero-desc", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.3")
        .fromTo(".hero-btns", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.2")
        .fromTo(".hero-photo", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.8, ease: "power2.out" }, "-=0.6");
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      <div className="floating-shape w-96 h-96 -top-32 -right-32" />
      <div className="floating-shape w-64 h-64 bottom-20 -left-20" />

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="hero-label text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-8">
            Portfolio — 2026
          </p>
          <h1 className="hero-name font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] tracking-tight mb-6">
            Vikas Jadav
          </h1>
          <p className="hero-tagline text-lg md:text-xl text-muted-foreground font-light mb-4">
            Frontend Developer · MERN Stack Learner
          </p>
          <p className="hero-desc text-base text-muted-foreground/80 max-w-xl leading-relaxed mb-12">
            A passionate B.Tech student building modern web applications with clean code,
            beautiful interfaces, and a relentless drive to learn and grow.
          </p>
          <div className="hero-btns flex flex-wrap items-center gap-4 justify-center md:justify-start">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#resume" className="btn-outline">
              <FileDown className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="hero-photo flex-shrink-0">
          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-border/60 shadow-lg">
            <img
              src={profileImg}
              alt="Vikas Jadav"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground/50">
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;
