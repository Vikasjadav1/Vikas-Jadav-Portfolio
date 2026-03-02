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
    <section id="home" ref={ref} className="relative min-h-screen flex items-center justify-center section-padding pt-32 overflow-hidden">
      {/* Subtle gradient orbs */}
      <div className="absolute top-20 right-10 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <div className="hero-label inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-muted/50 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="text-xs tracking-wide font-medium text-muted-foreground">
              Available for opportunities
            </span>
          </div>

          <h1 className="hero-name font-display text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight mb-5">
            Hi, I'm{" "}
            <span className="gradient-text">Vikas</span>
            <br />
            <span className="text-foreground">Jadav</span>
          </h1>

          <p className="hero-tagline text-lg md:text-xl text-muted-foreground mb-4">
            Software Engineer · Full-Stack Web Developer
          </p>

          <p className="hero-desc text-base text-muted-foreground/80 max-w-lg leading-relaxed mb-8">
            Computer Science student skilled in web development, cloud computing, and collaborative
            problem-solving. Google Cloud Arcade Facilitator with experience mentoring 500+ students.
          </p>

          <div className="hero-btns flex flex-wrap items-center gap-3 justify-center md:justify-start">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight className="w-4 h-4" />
            </a>
            <a href="/resume/Vikas-Jadav-Resume.pdf" download className="btn-outline">
              <FileDown className="w-4 h-4" />
              Resume
            </a>
          </div>
        </div>

        {/* Photo */}
        <div className="hero-photo flex-shrink-0">
          <div className="relative">
            <div className="absolute -inset-1 rounded-3xl gradient-bg-multi opacity-20 blur-xl" />
            <div className="relative w-52 h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-3xl overflow-hidden border-2 border-border shadow-2xl bg-card">
              <img
                src={profileLight}
                alt="Vikas Jadav"
                className="w-full h-full object-cover object-top dark:hidden"
              />
              <img
                src={profileDark}
                alt="Vikas Jadav"
                className="w-full h-full object-cover object-top hidden dark:block"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/40">
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
};

export default HeroSection;
