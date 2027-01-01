import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

// Counts up to a number the first time it is seen.
function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!seen || reduced) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (current) => {
        if (ref.current) ref.current.textContent = String(Math.round(current));
      },
    });
    return () => controls.stop();
  }, [seen, reduced, value]);

  return <span ref={ref}>{value}</span>;
}

export default Counter;
