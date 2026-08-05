import { gsap } from "gsap";

export const heroTimeline = ({
  heading,
  subtitle,
  buttons,
  image,
  particles,
}) => {
  const tl = gsap.timeline();

  tl.from(image, {
    scale: 0.7,
    opacity: 0,
    duration: 1,
  });

  tl.from(
    heading,
    {
      y: 80,
      opacity: 0,
      duration: 0.8,
    },
    "-=0.5"
  );

  tl.from(
    subtitle,
    {
      y: 50,
      opacity: 0,
      duration: 0.6,
    },
    "-=0.4"
  );

  tl.from(
    buttons,
    {
      opacity: 0,
      y: 30,
      stagger: 0.2,
    },
    "-=0.4"
  );

  tl.from(
    particles,
    {
      opacity: 0,
      scale: 0,
      stagger: 0.02,
    },
    "-=1"
  );

  return tl;
};