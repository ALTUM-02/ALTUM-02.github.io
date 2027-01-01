import { useEffect, useRef, useState, type PointerEvent } from "react";
import { skillGroups } from "../../data/portfolio";
import { techIcon } from "../../data/techIcons";

// Each skill group gets its own ring around the centre.
const orbits = [
  { radius: 5, speed: 0.16, height: 0.6, color: "#4b8bbe" },
  { radius: 8.5, speed: 0.1, height: -0.6, color: "#61dafb" },
  { radius: 11.5, speed: 0.07, height: 0.4, color: "#ff9142" },
];

const skills = skillGroups.flatMap(({ skills }, group) =>
  skills.map((name, index) => ({
    name,
    orbit: orbits[group % orbits.length],
    angle: (index / skills.length) * Math.PI * 2 + group,
  }))
);

const CAMERA = 30;
const STARS = 160;

type Props = { onPick: (skill: string) => void };

// A small 3D scene: the rings and stars are drawn on a canvas, and the skills are
// real buttons moved into place on top, so they work with a keyboard too.
function SkillUniverse({ onPick }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const view = useRef({ turn: 0, tilt: 0.55, paused: false });
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    view.current.paused = hovered !== null;
  }, [hovered]);

  useEffect(() => {
    const element = box.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!element || !canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stars = Array.from({ length: STARS }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 1.3 + 0.3,
      phase: Math.random() * Math.PI * 2,
    }));
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let time = 0;
    let onScreen = false;

    // Turns a point in the scene into a place on screen. Nearer points get a bigger scale.
    const project = (x: number, y: number, z: number) => {
      const { turn, tilt } = view.current;
      const turnedX = x * Math.cos(turn) - z * Math.sin(turn);
      const turnedZ = x * Math.sin(turn) + z * Math.cos(turn);
      const depth = turnedZ * Math.cos(tilt) + y * Math.sin(tilt);
      const up = y * Math.cos(tilt) - turnedZ * Math.sin(tilt);
      const scale = CAMERA / (CAMERA - depth);
      const unit = Math.min(width / 27, height / 17);
      return { x: width / 2 + turnedX * scale * unit, y: height / 2 - up * scale * unit, scale, depth };
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        context.globalAlpha = 0.35 + 0.35 * Math.sin(time * 1.5 + star.phase);
        context.fillStyle = "#fff";
        context.fillRect(star.x * width, star.y * height, star.size, star.size);
      }

      context.globalAlpha = 0.35;
      for (const { radius, height: level, color } of orbits) {
        context.strokeStyle = color;
        context.beginPath();
        for (let step = 0; step <= 96; step++) {
          const angle = (step / 96) * Math.PI * 2;
          const point = project(Math.cos(angle) * radius, level, Math.sin(angle) * radius);
          context.lineTo(point.x, point.y);
        }
        context.stroke();
      }
      context.globalAlpha = 1;

      skills.forEach(({ orbit, angle }, index) => {
        const button = buttons.current[index];
        if (!button) return;
        const turn = angle + time * orbit.speed;
        const point = project(
          Math.cos(turn) * orbit.radius,
          orbit.height + Math.sin(turn * 2) * 0.4,
          Math.sin(turn) * orbit.radius
        );
        const scale = point.scale * (width < 640 ? 0.62 : 0.9);
        button.style.transform = `translate(${point.x}px, ${point.y}px) translate(-50%, -50%) scale(${scale})`;
        // The centre sits at 50, so skills pass behind it and in front of it.
        button.style.zIndex = String(Math.round(50 + point.depth * 2));
      });
    };

    const animate = (now: number) => {
      const seconds = Math.min((now - last) / 1000, 0.1);
      last = now;
      if (!view.current.paused && !still) {
        time += seconds;
        if (!drag.current) view.current.turn += seconds * 0.04;
      }
      draw();
      frame = requestAnimationFrame(animate);
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      // Narrow screens look down from higher up, which spreads the rings out.
      if (!width && element.clientWidth < 640) view.current.tilt = 1.1;
      width = element.clientWidth;
      height = element.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const resizing = new ResizeObserver(resize);
    resizing.observe(element);

    // Nothing is drawn while the scene is scrolled out of sight.
    const watching = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === onScreen) return;
      onScreen = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (onScreen) {
        last = performance.now();
        frame = requestAnimationFrame(animate);
      }
    });
    watching.observe(element);

    return () => {
      cancelAnimationFrame(frame);
      resizing.disconnect();
      watching.disconnect();
    };
  }, []);

  const onPointerDown = (event: PointerEvent) => {
    drag.current = { x: event.clientX, y: event.clientY, moved: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    if (!drag.current.moved && Math.hypot(dx, dy) < 5) return;
    if (!drag.current.moved) event.currentTarget.setPointerCapture(event.pointerId);
    view.current.turn -= dx * 0.006;
    view.current.tilt = Math.min(Math.max(view.current.tilt + dy * 0.004, 0.2), 1.2);
    drag.current = { x: event.clientX, y: event.clientY, moved: true };
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div
      ref={box}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
      // Sideways swipes turn the scene; up and down still scrolls the page.
      className="relative isolate h-[420px] md:h-[600px] rounded-3xl overflow-hidden border border-panel-line bg-[#050510] touch-pan-y select-none"
    >
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 w-full h-full" />

      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-28 md:h-28 rounded-full flex items-center justify-center text-center text-[10px] md:text-sm font-black leading-tight tracking-widest text-white bg-[radial-gradient(circle_at_35%_30%,#a9d0f5,#3b6790_55%,#1b3350)] shadow-[0_0_60px_#3b6790] pointer-events-none"
      >
        FULL STACK
      </div>

      {skills.map(({ name }, index) => {
        const { icon: Icon, color } = techIcon(name);
        const active = hovered === name;
        return (
          <button
            key={name}
            ref={(element) => {
              buttons.current[index] = element;
            }}
            type="button"
            onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(name)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(name)}
            onBlur={() => setHovered(null)}
            onClick={() => onPick(name)}
            className={`absolute left-0 top-0 flex flex-col items-center gap-1 rounded-xl transition-opacity ${hovered && !active ? "opacity-40" : ""}`}
          >
            <span
              className="w-12 h-12 rounded-full flex items-center justify-center border bg-[#0d1428] transition-shadow"
              style={{ borderColor: color, boxShadow: `0 0 ${active ? 28 : 10}px ${color}90` }}
            >
              <Icon size={24} color={color} />
            </span>
            {/* There is no room for every name on a phone; the icon links still announce it. */}
            <span className={`text-xs font-bold whitespace-nowrap text-white [text-shadow:0_0_6px_#000] ${active ? "" : "sr-only sm:not-sr-only"}`}>
              {name}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default SkillUniverse;
