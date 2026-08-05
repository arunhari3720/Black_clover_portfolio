// src/animations/manager/scrollManager.js

import { gsap } from "../config/gsapConig";

class ScrollManager {
  constructor() {
    this.contexts = new Map();
    this.isLocked = false;
  }

  // --------------------------------
  // REGISTER SCROLL ANIMATION
  // --------------------------------

  register(name, animation) {
    if (!name || !animation) return;

    this.unregister(name);

    this.contexts.set(name, animation);

    return animation;
  }

  // --------------------------------
  // CREATE REVEAL
  // --------------------------------

  reveal(element, options = {}) {
    if (!element) return;

    const {
      y = 60,
      opacity = 0,
      duration = 1,
      delay = 0,
      start = "top 85%",
      once = true,
      ease = "power3.out",
    } = options;

    const animation = gsap.fromTo(
      element,
      {
        y,
        opacity,
      },
      {
        y: 0,
        opacity: 1,
        duration,
        delay,
        ease,

        scrollTrigger: {
          trigger: element,
          start,
          toggleActions: once
            ? "play none none none"
            : "play reverse play reverse",
        },
      }
    );

    return this.register(
      `reveal-${Date.now()}-${Math.random()}`,
      animation
    );
  }

  // --------------------------------
  // STAGGER REVEAL
  // --------------------------------

  staggerReveal(elements, options = {}) {
    if (!elements || !elements.length) return;

    const {
      y = 50,
      opacity = 0,
      duration = 0.8,
      stagger = 0.12,
      start = "top 85%",
      ease = "power3.out",
    } = options;

    const animation = gsap.fromTo(
      elements,
      {
        y,
        opacity,
      },
      {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease,

        scrollTrigger: {
          trigger: elements[0],
          start,
          toggleActions:
            "play none none none",
        },
      }
    );

    return this.register(
      `stagger-${Date.now()}-${Math.random()}`,
      animation
    );
  }

  // --------------------------------
  // PARALLAX
  // --------------------------------

  parallax(element, options = {}) {
    if (!element) return;

    const {
      y = -100,
      start = "top bottom",
      end = "bottom top",
      scrub = true,
    } = options;

    const animation = gsap.to(element, {
      y,

      ease: "none",

      scrollTrigger: {
        trigger: element,
        start,
        end,
        scrub,
      },
    });

    return this.register(
      `parallax-${Date.now()}-${Math.random()}`,
      animation
    );
  }

  // --------------------------------
  // PIN SECTION
  // --------------------------------

  pin(element, options = {}) {
    if (!element) return;

    const {
      start = "top top",
      end = "+=1000",
      scrub = true,
    } = options;

    const animation = gsap.to(element, {
      scrollTrigger: {
        trigger: element,
        start,
        end,
        scrub,
        pin: true,
      },
    });

    return this.register(
      `pin-${Date.now()}-${Math.random()}`,
      animation
    );
  }

  // --------------------------------
  // LOCK SCROLL
  // --------------------------------

  lock() {
    if (this.isLocked) return;

    document.body.style.overflow = "hidden";

    this.isLocked = true;
  }

  // --------------------------------
  // UNLOCK SCROLL
  // --------------------------------

  unlock() {
    document.body.style.overflow = "";

    this.isLocked = false;
  }

  // --------------------------------
  // REFRESH
  // --------------------------------

  refresh() {
    ScrollTrigger?.refresh?.();
  }

  // --------------------------------
  // UNREGISTER
  // --------------------------------

  unregister(name) {
    const animation = this.contexts.get(name);

    if (!animation) return;

    animation.scrollTrigger?.kill();
    animation.kill();

    this.contexts.delete(name);
  }

  // --------------------------------
  // CLEAR ALL
  // --------------------------------

  clear() {
    this.contexts.forEach((animation) => {
      animation.scrollTrigger?.kill();
      animation.kill();
    });

    this.contexts.clear();
  }

  // --------------------------------
  // DESTROY
  // --------------------------------

  destroy() {
    this.clear();
    this.unlock();
  }
}

export default new ScrollManager();