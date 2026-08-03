import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", move);

    return () =>
      window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div
        className="
        pointer-events-none
        fixed
        z-[9999]
        h-4
        w-4
        rounded-full
        bg-red-500
        "
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
        }}
      />

      <div
        className="
        pointer-events-none
        fixed
        z-[9998]
        h-10
        w-10
        rounded-full
        border
        border-red-500
        "
        style={{
          left: position.x,
          top: position.y,
          transform: "translate(-50%, -50%)",
        }}
      />
    </>
  );
}