import { gsap } from "../config/gsapConig";

export const playThemeTransition = ({
  overlay,
  smoke,
  fairy,
  fromTheme,
  toTheme,
  onMidpoint,
  onComplete,
}) => {
  const tl = gsap.timeline({
    paused: true,
    onComplete,
  });

  const goingToAsta = toTheme === "asta";
  const goingToYuno = toTheme === "yuno";

  // --------------------------------
  // COMMON RESET
  // --------------------------------

  tl.set(overlay, {
    display: "block",
    opacity: 0,
  });

  if (smoke) {
    tl.set(smoke, {
      opacity: 0,
      scale: 0.5,
    });
  }

  if (fairy) {
    tl.set(fairy, {
      opacity: 0,
      x: -300,
      y: 0,
    });
  }

  // --------------------------------
  // ASTA TRANSITION
  // --------------------------------

  if (goingToAsta) {
    tl.to(overlay, {
      background:
        "radial-gradient(circle, rgba(127,29,29,0.95), rgba(0,0,0,1))",
      opacity: 1,
      duration: 0.45,
      ease: "power2.in",
    });

    // Black smoke / anti magic
    if (smoke) {
      tl.to(
        smoke,
        {
          opacity: 1,
          scale: 2.2,
          rotation: 15,
          duration: 0.9,
          ease: "power2.out",
        },
        "-=0.2"
      );

      tl.to(smoke, {
        scale: 3,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in",
      });
    }

    // Theme actually changes here
    tl.call(() => {
      onMidpoint?.();
    });

    // Reveal
    tl.to(overlay, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    });
  }

  // --------------------------------
  // YUNO TRANSITION
  // --------------------------------

  if (goingToYuno) {
    tl.to(overlay, {
      background:
        "radial-gradient(circle, rgba(6,78,59,0.95), rgba(0,0,0,1))",
      opacity: 1,
      duration: 0.45,
      ease: "power2.in",
    });

    // Fairy enters
    if (fairy) {
      tl.to(
        fairy,
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.out",
        },
        "-=0.2"
      );

      tl.to(fairy, {
        y: -20,
        repeat: 3,
        yoyo: true,
        duration: 0.25,
        ease: "sine.inOut",
      });
    }

    // Theme changes at the midpoint
    tl.call(() => {
      onMidpoint?.();
    });

    // Green overlay disappears
    tl.to(overlay, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    });
  }

  return tl;
};