import { useEffect, useRef } from "react";

const CHARACTERS = "01{}[]()<>=/;:const let return import class def self React Django Python";
const WIDTH = 180;
const FONT_SIZE = 11;
const FRAME_MS = 1000 / 30;

// Falling code characters down the right edge of wide screens.
function MatrixRain({ dark }: { dark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 1023px)").matches) return;

    const columns = Array.from({ length: Math.floor(WIDTH / FONT_SIZE) }, () => ({
      row: Math.random() * -50,
      speed: 0.3 + Math.random() * 0.7,
    }));
    let frame = 0;
    let last = 0;

    const resize = () => {
      canvas.width = WIDTH;
      canvas.height = window.innerHeight;
      context.font = `${FONT_SIZE}px "JetBrains Mono", monospace`;
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - last < FRAME_MS) return;
      last = now;

      // Fade what is there instead of clearing it, which leaves the trails.
      context.globalCompositeOperation = "destination-out";
      context.fillStyle = "rgba(0, 0, 0, 0.08)";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.globalCompositeOperation = "source-over";
      context.fillStyle = dark ? "rgb(59, 200, 100)" : "rgb(59, 103, 144)";

      columns.forEach((column, index) => {
        const character = CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
        const y = column.row * FONT_SIZE;
        context.fillText(character, index * FONT_SIZE, y);
        column.row = y > canvas.height && Math.random() > 0.975 ? 0 : column.row + column.speed;
      });
    };

    resize();
    window.addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [dark]);

  return <canvas ref={canvasRef} className="hidden lg:block absolute top-0 right-0 opacity-20" />;
}

export default MatrixRain;
