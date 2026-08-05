import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const aboutTimeline = ({
  section,
  title,
  image,
  content,
}) => {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 75%",
    },
  });

  tl.from(title, {
    y: 80,
    opacity: 0,
  });

  tl.from(
    image,
    {
      x: -100,
      opacity: 0,
    },
    "-=0.4"
  );

  tl.from(
    content,
    {
      x: 100,
      opacity: 0,
    },
    "-=0.6"
  );

  return tl;
};