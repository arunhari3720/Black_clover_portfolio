import { useEffect, useRef } from "react";

import backgroundManager from "../../animations/manager/backgroundManager";

export default function Background() {
  const backgroundRef = useRef(null);

  useEffect(() => {
    if (!backgroundRef.current) return;

    backgroundManager.initialize(
      backgroundRef.current
    );

    return () => {
      backgroundManager.destroy();
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      id="theme-background"
      className="
        pointer-events-none
        fixed
        inset-0
        -z-10
        overflow-hidden
      "
      aria-hidden="true"
    />
  );
}