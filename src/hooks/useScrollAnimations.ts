import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimations = () => {
  useEffect(() => {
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

    // Alternating slide-in sections with fade + scale
    const sections = gsap.utils.toArray<HTMLElement>(".scroll-section");
    sections.forEach((section, i) => {
      const fromX = i % 2 === 0 ? -60 : 60;
      gsap.fromTo(
        section,
        { x: fromX, opacity: 0, scale: 0.98 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Stagger cards with subtle motion
    const cardGroups = gsap.utils.toArray<HTMLElement>(".stagger-container");
    cardGroups.forEach((container) => {
      const cards = container.querySelectorAll(".stagger-card");
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: container,
            start: "top 82%",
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
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Timeline items
    const timelineItems = gsap.utils.toArray<HTMLElement>(".timeline-item");
    timelineItems.forEach((item, i) => {
      const fromX = i % 2 === 0 ? -40 : 40;
      gsap.fromTo(
        item,
        { x: fromX, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Skill bar fill animation
    const skillBars = gsap.utils.toArray<HTMLElement>(".skill-bar-fill");
    skillBars.forEach((bar) => {
      const targetWidth = bar.getAttribute("data-width") || "0%";
      gsap.fromTo(
        bar,
        { width: "0%" },
        {
          width: targetWidth,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Counter animation for stats
    const counters = gsap.utils.toArray<HTMLElement>(".stat-counter");
    counters.forEach((counter) => {
      const target = counter.getAttribute("data-value") || "0";
      const numericValue = parseInt(target.replace(/\D/g, ""), 10);
      const suffix = target.replace(/[0-9]/g, "");
      const obj = { val: 0 };

      gsap.to(obj, {
        val: numericValue,
        duration: 1.5,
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

    // Navbar background on scroll
    gsap.to("nav", {
      scrollTrigger: {
        trigger: document.body,
        start: "100px top",
        toggleActions: "play none none reverse",
        onEnter: () => {
          document.querySelector("nav")?.classList.add("nav-scrolled");
        },
        onLeaveBack: () => {
          document.querySelector("nav")?.classList.remove("nav-scrolled");
        },
      },
    });

    // Floating shapes parallax
    const shapes = gsap.utils.toArray<HTMLElement>(".floating-shape");
    shapes.forEach((shape) => {
      gsap.to(shape, {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: shape.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });

    // Glow lines shimmer on scroll
    const glowLines = gsap.utils.toArray<HTMLElement>(".glow-line");
    glowLines.forEach((line) => {
      gsap.fromTo(
        line,
        { opacity: 0, scaleX: 0 },
        {
          opacity: 1,
          scaleX: 1,
          duration: 1,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: line,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Footer reveal
    gsap.fromTo(
      "footer",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "footer",
          start: "top 92%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
};
