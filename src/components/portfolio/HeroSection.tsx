import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown, ArrowRight, FileDown } from "lucide-react";
import profileLight from "@/assets/profile-light.png";
import profileDark from "@/assets/profile-dark.png";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo(".hero-photo", { scale: 0.85, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 1, ease: "power3.out" })
        .fromTo(".hero-label", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.5")
        .fromTo(".hero-name", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.4")
        .fromTo(".hero-tagline", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, "-=0.4")
        .fromTo(".hero-desc", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, "-=0.3")
        .fromTo(".hero-btns", { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.2")
        .fromTo(".hero-status", { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5 }, "-=0.3");
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      <div className="floating-shape w-96 h-96 -top-32 -right-32" />
      <div className="floating-shape w-64 h-64 bottom-20 -left-20" />
      <div className="floating-orb w-[500px] h-[500px] top-1/4 left-1/3" />
      <div className="dot-pattern w-64 h-64 bottom-20 right-10 opacity-30" />

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <p className="hero-label text-[13px] tracking-[0.2em] uppercase text-muted-foreground mb-8">
            Portfolio — 2026
          </p>
          <h1 className="hero-name font-display text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.05] tracking-tight mb-6">
            <span className="text-yellow-300">Vikas Jadav</span>
          </h1>
          <p className="hero-tagline text-lg md:text-xl text-muted-foreground font-light mb-4">
            Software Engineer · Full-Stack Web Developer
          </p>
          <p className="hero-desc text-base text-muted-foreground/80 max-w-xl leading-relaxed mb-10">
            Computer Science student skilled in web development, cloud computing, and collaborative
            problem-solving. Google Cloud Arcade Facilitator with experience mentoring 500+ students.
          </p>

          {/* Status indicator */}
          <div className="hero-status flex items-center gap-2 mb-10 justify-center md:justify-start">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs text-muted-foreground tracking-wide">Available for opportunities</span>
          </div>

          <div className="hero-btns flex flex-wrap items-center gap-4 justify-center md:justify-start">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/resume/Vikas-Jadav-Resume.pdf" download="Vikas-Jadav-Resume.pdf" className="btn-outline">
              <FileDown className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="hero-photo flex-shrink-0">
          <div className="relative group">
            {/* Decorative ring */}
            <div className="absolute -inset-2 rounded-full border border-border/40 group-hover:border-border/70 transition-colors duration-700" />
            <div className="absolute -inset-4 rounded-full border border-border/20 group-hover:border-border/40 transition-colors duration-700" />
            <div className="absolute -inset-6 rounded-full border border-border/10 group-hover:border-border/20 transition-colors duration-700" />
            <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-border/50 shadow-2xl">
              {/* Light mode image */}
              <img
                src={profileLight}
                alt="Vikas Jadav"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top dark:hidden"
              />
              {/* Dark mode image */}
              <img
                src={profileDark}
                alt="Vikas Jadav"
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top hidden dark:block"
              />
            </div>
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
