import { useEffect, useRef } from "react";

const BARS = 90;
const HEIGHT = 110;

// Moving bars along the bottom of the home screen, like an audio display.
function Waveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bars = Array.from({ length: BARS }, (_, index) => ({
      speed: 0.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      size: 0.15 + Math.sin((index / BARS) * Math.PI) * 0.7 + Math.random() * 0.15,
    }));
    let frame = 0;

    const draw = (now: number) => {
      const time = now / 1000;
      const step = canvas.width / BARS;
      context.clearRect(0, 0, canvas.width, HEIGHT);

      bars.forEach((bar, index) => {
        const value = Math.abs(Math.sin(time * bar.speed + bar.phase)) * bar.size;
        const height = value * HEIGHT * 0.9 + 2;
        const top = (HEIGHT - height) / 2;
        const gradient = context.createLinearGradient(0, top + height, 0, top);
        gradient.addColorStop(0, "rgba(59, 103, 144, 0.2)");
        gradient.addColorStop(0.6, "rgba(59, 103, 144, 0.7)");
        gradient.addColorStop(1, value > 0.55 ? "rgba(255, 111, 0, 0.7)" : "rgba(59, 103, 144, 0.5)");
        context.fillStyle = gradient;
        context.fillRect(index * step, top, step * 0.7, height);
      });

      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = HEIGHT;
      if (still) draw(0);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="block w-full" style={{ height: HEIGHT }} />;
}

export default Waveform;
