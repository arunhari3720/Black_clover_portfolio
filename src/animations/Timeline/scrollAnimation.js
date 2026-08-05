import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const animateSection = (target) => {
  gsap.from(target, {
    scrollTrigger: {
      trigger: target,
      start: "top 80%",
      toggleActions: "play none none reverse",
    },

    opacity: 0,
    y: 80,
    duration: 1,
    ease: "power3.out",
  });
};

export const animateCards = (cards) => {
  gsap.from(cards, {
    scrollTrigger: {
      trigger: cards[0],
      start: "top 80%",
    },

    opacity: 0,
    y: 100,
    stagger: 0.2,
    duration: 1,
  });
};