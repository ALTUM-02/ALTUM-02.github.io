import { useEffect, useRef } from "react";

const COUNT = 80;
const LINK_DISTANCE = 150;
const COLOR = "56, 189, 248";

// Drifting dots joined by lines, drawn behind the page.
function Background({ className = "fixed inset-0 -z-10" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;

    // Positions are fractions of the screen, so they survive a resize.
    const dots = Array.from({ length: COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      dx: (Math.random() - 0.5) * 0.8,
      dy: (Math.random() - 0.5) * 0.8,
    }));

    const draw = () => {
      // Fewer dots on small screens keeps the text easy to read.
      const visible = dots.slice(0, width < 768 ? COUNT / 2 : COUNT);
      context.clearRect(0, 0, width, height);

      visible.forEach((dot, index) => {
        const x = dot.x * width;
        const y = dot.y * height;

        context.fillStyle = `rgba(${COLOR}, 0.7)`;
        context.beginPath();
        context.arc(x, y, 2, 0, Math.PI * 2);
        context.fill();

        for (const other of visible.slice(index + 1)) {
          const otherX = other.x * width;
          const otherY = other.y * height;
          const distance = Math.hypot(x - otherX, y - otherY);
          if (distance > LINK_DISTANCE) continue;

          context.strokeStyle = `rgba(${COLOR}, ${0.3 * (1 - distance / LINK_DISTANCE)})`;
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(otherX, otherY);
          context.stroke();
        }
      });
    };

    const animate = () => {
      for (const dot of dots) {
        dot.x = (dot.x + dot.dx / width + 1) % 1;
        dot.y = (dot.y + dot.dy / height + 1) % 1;
      }
      draw();
      frame = requestAnimationFrame(animate);
    };

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none w-full h-full ${className}`}
    />
  );
}

export default Background;
