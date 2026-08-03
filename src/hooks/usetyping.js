import { useEffect, useState } from "react";

const texts = [
  "Surpass Your Limits.",
  "Build Beyond Expectations.",
  "Transform Ideas Into Reality.",
  "Become Stronger Every Day.",
];

export default function useTyping() {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let current = 0;

    const text = texts[index];

    const interval = setInterval(() => {
      setDisplayText(text.slice(0, current + 1));

      current++;

      if (current >= text.length) {
        clearInterval(interval);

        setTimeout(() => {
          setIndex((prev) => (prev + 1) % texts.length);
        }, 2000);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [index]);

  return displayText;
}