import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Mode = "default" | "link" | "text" | "press";

const TRAIL = 12;
const colors: Record<Mode, string> = { default: "#5b87b0", link: "#ff6f00", text: "#a78bfa", press: "#22c55e" };
const ringSizes: Record<Mode, number> = { default: 32, link: 52, text: 20, press: 18 };

const modeAt = (target: EventTarget | null): Mode => {
  if (!(target instanceof Element)) return "default";
  if (target.closest("input, textarea")) return "text";
  return target.closest("a, button, [role='button']") ? "link" : "default";
};

// A ring that follows the mouse with a short orange trail. Hidden on touch screens.
function Cursor() {
  const trail = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("default");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { damping: 28, stiffness: 400 });
  const ringY = useSpring(y, { damping: 28, stiffness: 400 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const points: { x: number; y: number }[] = [];
    let frame = 0;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      setMode((current) => (current === "press" ? current : modeAt(event.target)));
    };
    const onDown = () => setMode("press");
    const onUp = (event: PointerEvent) => setMode(modeAt(event.target));
    const onLeave = () => setVisible(false);

    const drawTrail = () => {
      points.push({ x: x.get(), y: y.get() });
      if (points.length > TRAIL) points.shift();
      points.forEach((point, index) => {
        const dot = trail.current?.children[index] as HTMLElement | undefined;
        if (!dot) return;
        const age = index / TRAIL;
        dot.style.transform = `translate(${point.x - 4}px, ${point.y - 4}px) scale(${0.25 + age * 0.75})`;
        dot.style.opacity = String(age * 0.5);
      });
      frame = requestAnimationFrame(drawTrail);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    if (!still) frame = requestAnimationFrame(drawTrail);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y]);

  const color = colors[mode];

  return (
    <div
      aria-hidden
      className={`hidden pointer-fine:block fixed inset-0 z-[2000] pointer-events-none transition-opacity ${visible ? "" : "opacity-0"}`}
    >
      <div ref={trail}>
        {Array.from({ length: TRAIL }, (_, index) => (
          <span key={index} className="absolute top-0 left-0 w-2 h-2 rounded-full bg-accent opacity-0" />
        ))}
      </div>

      <motion.div className="absolute top-0 left-0" style={{ x: ringX, y: ringY }}>
        <motion.div
          className="rounded-full border-2"
          initial={false}
          animate={{ width: ringSizes[mode], height: ringSizes[mode] }}
          style={{ borderColor: color, translateX: "-50%", translateY: "-50%" }}
        />
      </motion.div>

      <motion.div className="absolute top-0 left-0" style={{ x, y }}>
        <div
          className="w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full"
          style={{ background: color, boxShadow: `0 0 8px ${color}` }}
        />
      </motion.div>
    </div>
  );
}

export default Cursor;
