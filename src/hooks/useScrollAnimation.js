
import { useEffect, useRef } from "react";

import scrollManager from "../animations/manager/scrollManager";

export default function useScrollAnimation(
  animation,
  options = {}
) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;

    if (animation === "reveal") {
      scrollManager.reveal(
        element,
        options
      );
    }

    if (animation === "parallax") {
      scrollManager.parallax(
        element,
        options
      );
    }

    return () => {
      scrollManager.clear();
    };
  }, []);

  return ref;
}

