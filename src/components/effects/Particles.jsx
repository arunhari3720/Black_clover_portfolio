// src/components/effects/particles.jsx

import { useEffect, useRef } from "react";

import particleManager from "../../animations/manager/particleManager";

export default function Particles() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    particleManager.initialize(
      containerRef.current
    );

    return () => {
      particleManager.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="
        pointer-events-none
        fixed
        inset-0
        z-10
        overflow-hidden
      "
      aria-hidden="true"
    />
  );
}