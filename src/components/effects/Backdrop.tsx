import { motion } from "framer-motion";
import FloatingCode from "./FloatingCode";
import MatrixRain from "./MatrixRain";

const orbs = [
  { color: "rgba(59,103,144,0.14)", size: 700, left: "-10%", top: "0%", x: [0, 60, -20, 0], y: [0, -40, 30, 0], duration: 22 },
  { color: "rgba(255,111,0,0.07)", size: 500, left: "60%", top: "45%", x: [0, -50, 30, 0], y: [0, 40, -20, 0], duration: 18 },
  { color: "rgba(167,139,250,0.08)", size: 400, left: "30%", top: "70%", x: [0, 30, -40, 0], y: [0, -30, 20, 0], duration: 26 },
];

// Everything that moves behind the pages: grid, scan line, glows, code rain and snippets.
function Backdrop({ dark }: { dark: boolean }) {
  return (
    <div aria-hidden className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {orbs.map((orb) => (
        <motion.div
          key={orb.left}
          className="absolute rounded-full"
          style={{
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            background: `radial-gradient(circle, ${orb.color}, transparent 70%)`,
          }}
          animate={{ x: orb.x, y: orb.y }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-size-[64px_64px]" />

      <motion.div
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-brand to-transparent"
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: ["0vh", "100vh"], opacity: [0, 0.8, 0.8, 0] }}
        transition={{ duration: 8, repeat: Infinity, repeatDelay: 5, ease: "linear", times: [0, 0.05, 0.95, 1] }}
      />

      <MatrixRain dark={dark} />
      <FloatingCode />
    </div>
  );
}

export default Backdrop;
