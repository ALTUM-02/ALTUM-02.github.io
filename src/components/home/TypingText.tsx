import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

function TypingText({ text }: { text: string }) {
  const reduced = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const length = reduced ? text.length : typed;

  useEffect(() => {
    if (length >= text.length) return;
    const id = setTimeout(() => setTyped(length + 1), 60);
    return () => clearTimeout(id);
  }, [length, text]);

  // The untyped part is invisible rather than missing, so nothing moves as it types.
  return (
    <span className="font-mono">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.slice(0, length)}
        <span className="inline-block w-0 animate-pulse">|</span>
        <span className="invisible">{text.slice(length)}</span>
      </span>
    </span>
  );
}

export default TypingText;
