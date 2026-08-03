import { useEffect, useState } from "react";

export default function Lightning() {
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFlash(true);

      setTimeout(() => {
        setFlash(false);
      }, 120);
    }, 4000 + Math.random() * 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`
      fixed
      inset-0
      pointer-events-none
      z-40
      transition-opacity
      duration-100
      ${
        flash
          ? "opacity-100 bg-red-500/10"
          : "opacity-0"
      }
      `}
    />
  );
}