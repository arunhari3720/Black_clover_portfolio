import { gsap } from "gsap";

export const loadingTimeline = ({
  logo,
  book,
  particles,
  loadingScreen,
  onComplete,
}) => {
  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
    onComplete,
  });

  tl.set([logo, book], {
    opacity: 0,
    scale: 0.8,
  });

  tl.fromTo(
    loadingScreen,
    {
      opacity: 1,
    },
    {
      opacity: 1,
      duration: 0.5,
    }
  );

  tl.to(book, {
    opacity: 1,
    y: -20,
    scale: 1,
    duration: 1,
  });

  tl.to(
    particles,
    {
      opacity: 1,
      stagger: 0.02,
      duration: 0.5,
    },
    "-=0.8"
  );

  tl.to(logo, {
    opacity: 1,
    y: 0,
    duration: 0.7,
  });

  tl.to(loadingScreen, {
    opacity: 0,
    duration: 1,
    pointerEvents: "none",
  });

  return tl;
};