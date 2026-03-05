import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimations = () => {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        const id = (anchor as HTMLAnchorElement).getAttribute("href")?.slice(1);
        if (id) {
          const el = document.getElementById(id);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }
      });
    });

    // Scroll progress bar
    gsap.to(".scroll-progress-bar", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.3,
      },
    });

    // Sections: smooth parallax-style reveal
    const sections = gsap.utils.toArray<HTMLElement>(".scroll-section");
    sections.forEach((section, i) => {
      const fromX = i % 2 === 0 ? -40 : 40;
      gsap.fromTo(
        section,
        { x: fromX, opacity: 0, scale: 0.97 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 88%",
            end: "top 35%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animate section numbers
      const sectionNum = section.querySelector(".section-number");
      if (sectionNum) {
        gsap.fromTo(
          sectionNum,
          { x: i % 2 === 0 ? -80 : 80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });

    // Stagger cards
    const cardGroups = gsap.utils.toArray<HTMLElement>(".stagger-container");
    cardGroups.forEach((container) => {
      const cards = container.querySelectorAll(".stagger-card");
      gsap.fromTo(
        cards,
        { y: 50, opacity: 0, scale: 0.93 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: container,
            start: "top 84%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Fade-up elements
    const fadeEls = gsap.utils.toArray<HTMLElement>(".fade-up");
    fadeEls.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Timeline items
    const timelineItems = gsap.utils.toArray<HTMLElement>(".timeline-item");
    timelineItems.forEach((item, i) => {
      const fromX = i % 2 === 0 ? -50 : 50;
      gsap.fromTo(
        item,
        { x: fromX, opacity: 0, scale: 0.95 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Skill bar fill
    const skillBars = gsap.utils.toArray<HTMLElement>(".skill-bar-fill");
    skillBars.forEach((bar) => {
      const targetWidth = bar.getAttribute("data-width") || "0%";
      gsap.fromTo(
        bar,
        { width: "0%" },
        {
          width: targetWidth,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Counter animation
    const counters = gsap.utils.toArray<HTMLElement>(".stat-counter");
    counters.forEach((counter) => {
      const target = counter.getAttribute("data-value") || "0";
      const numericValue = parseInt(target.replace(/\D/g, ""), 10);
      const suffix = target.replace(/[0-9]/g, "");
      const obj = { val: 0 };

      gsap.to(obj, {
        val: numericValue,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counter,
          start: "top 88%",
          toggleActions: "play none none reverse",
          onLeaveBack: () => {
            counter.textContent = "0" + suffix;
          },
        },
        onUpdate: () => {
          counter.textContent = Math.floor(obj.val) + suffix;
        },
      });
    });

    // Navbar scrolled state
    gsap.to("nav", {
      scrollTrigger: {
        trigger: document.body,
        start: "100px top",
        toggleActions: "play none none reverse",
        onEnter: () => document.querySelector("nav")?.classList.add("nav-scrolled"),
        onLeaveBack: () => document.querySelector("nav")?.classList.remove("nav-scrolled"),
      },
    });

    // Floating shapes parallax
    const shapes = gsap.utils.toArray<HTMLElement>(".floating-shape, .floating-orb");
    shapes.forEach((shape) => {
      gsap.to(shape, {
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: shape.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    });

    // Dot patterns subtle parallax
    const dots = gsap.utils.toArray<HTMLElement>(".dot-pattern");
    dots.forEach((dot) => {
      gsap.to(dot, {
        y: -30,
        x: 10,
        ease: "none",
        scrollTrigger: {
          trigger: dot.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        },
      });
    });

    // Glow lines
    const glowLines = gsap.utils.toArray<HTMLElement>(".glow-line");
    glowLines.forEach((line) => {
      gsap.fromTo(
        line,
        { opacity: 0, scaleX: 0 },
        {
          opacity: 1,
          scaleX: 1,
          duration: 1.2,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: line,
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Footer
    gsap.fromTo(
      "footer",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "footer",
          start: "top 94%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
};
