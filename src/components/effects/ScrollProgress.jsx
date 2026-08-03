import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [scroll, setScroll] = useState(0);

  useEffect(() => {
    const handle = () => {
      const total =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const current =
        (window.scrollY / total) * 100;

      setScroll(current);
    };

    window.addEventListener("scroll", handle);

    return () =>
      window.removeEventListener(
        "scroll",
        handle
      );
  }, []);

  return (
    <div
      className="
      fixed
      left-0
      top-0
      z-[999]
      h-1
      bg-red-600
      "
      style={{
        width: `${scroll}%`,
      }}
    />
  );
}