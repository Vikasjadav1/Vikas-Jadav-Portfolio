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
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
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

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
};
