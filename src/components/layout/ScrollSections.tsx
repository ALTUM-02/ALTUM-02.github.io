import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

// The ids match sections in each page.
const sections: Record<string, { id: string; label: string; color: string }[]> = {
  "/": [
    { id: "home", label: "Home", color: "#5b87b0" },
    { id: "terminal", label: "Terminal", color: "#22c55e" },
    { id: "about", label: "About", color: "#ff6f00" },
    { id: "stack", label: "Stack", color: "#a78bfa" },
  ],
  "/skills": [
    { id: "overview", label: "Overview", color: "#5b87b0" },
    { id: "universe", label: "Universe", color: "#a78bfa" },
    { id: "proficiency", label: "Proficiency", color: "#ff6f00" },
    { id: "experience", label: "Experience", color: "#22c55e" },
  ],
};

// Dots on the right edge showing which part of a long page is on screen.
function ScrollSections() {
  const { pathname } = useLocation();
  const [active, setActive] = useState("");
  const items = sections[pathname];

  useEffect(() => {
    if (!items) return;
    const onScroll = () => {
      const reached = items.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top < window.innerHeight / 2;
      });
      setActive(reached.at(-1)?.id ?? items[0].id);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  if (!items) return null;
  const current = items.some(({ id }) => id === active) ? active : items[0].id;

  return (
    <nav aria-label="On this page" className="hidden lg:block fixed right-4 top-1/2 -translate-y-1/2 z-40 panel px-1 py-2">
      {items.map(({ id, label, color }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={current === id ? "true" : undefined}
          className="group relative flex items-center justify-center w-5 h-6"
        >
          <span
            className={`rounded-full transition-all ${current === id ? "w-2 h-2" : "w-1.5 h-1.5 opacity-40"}`}
            style={{ background: color, boxShadow: current === id ? `0 0 8px ${color}` : undefined }}
          />
          <span className="absolute right-full mr-3 px-2 py-0.5 rounded panel font-mono text-[10px] text-body opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}

export default ScrollSections;
