import React, { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

function Typewriter({ text, speed = 100 }) {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    setCount(0);
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          return c;
        }
        return c + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, prefersReducedMotion]);

  const visible = prefersReducedMotion ? text : text.slice(0, count);

  return (
    <div className="px-2">
      {/* aria-label gives screen readers the whole sentence at once */}
      <h1
        aria-label={text}
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight sm:leading-tight md:leading-tight lg:leading-tight min-h-[2em] sm:min-h-0"
      >
        <span aria-hidden="true">{visible}</span>
        <span
          aria-hidden="true"
          className="inline-block w-1 h-[0.9em] bg-primary ml-1 animate-pulse align-middle"
        ></span>
      </h1>
    </div>
  );
}

export default Typewriter;
