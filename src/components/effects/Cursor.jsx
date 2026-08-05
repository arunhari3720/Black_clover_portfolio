
import { useEffect, useRef } from "react";

import cursorManager from "../../animations/manager/cursorManager";

export default function Cursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    if (
      !cursorRef.current ||
      !followerRef.current
    ) {
      return;
    }

    cursorManager.initialize(
      cursorRef.current,
      followerRef.current
    );

    return () => {
      cursorManager.destroy();
    };
  }, []);

  return (
    <>
      {/* Main Cursor */}
      <div
        ref={cursorRef}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[9998]
          h-2
          w-2
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-red-500
          shadow-[0_0_12px_rgba(239,68,68,0.8)]
        "
        aria-hidden="true"
      />

      {/* Cursor Follower */}
      <div
        ref={followerRef}
        className="
          pointer-events-none
          fixed
          left-0
          top-0
          z-[9997]
          h-8
          w-8
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          border
          border-red-500/50
        "
        aria-hidden="true"
      />
    </>
  );
}
