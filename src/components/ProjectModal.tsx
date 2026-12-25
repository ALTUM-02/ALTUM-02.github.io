import { useEffect, useRef, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "../data/portfolio";

type Props = { project: Project; onClose: () => void };

function ProjectModal({ project, onClose }: Props) {
  const panel = useRef<HTMLDivElement>(null);

  // Move focus into the popup, stop the page scrolling, and undo both on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panel.current?.focus();

    return () => {
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") onClose();
    if (event.key !== "Tab") return;

    // Keep Tab inside the popup.
    const items = panel.current!.querySelectorAll<HTMLElement>("a, button");
    const first = items[0];
    const last = items[items.length - 1];
    const current = document.activeElement;

    if (event.shiftKey && (current === first || current === panel.current)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && current === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <motion.div
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-[1000]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        className="relative bg-slate-900 text-white border border-slate-700 p-6 md:p-8 rounded-xl max-w-lg w-full max-h-full overflow-y-auto outline-none"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-sky-400 transition"
        >
          <X size={22} />
        </button>

        <h2 id="project-modal-title" className="text-2xl font-bold mb-4 pr-10">
          {project.title}
        </h2>
        <p className="text-gray-300 mb-4 leading-relaxed">{project.desc}</p>

        <ul className="list-disc pl-5 space-y-1 text-gray-300 marker:text-sky-400 mb-6">
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>

        <ul className="flex flex-wrap gap-2 mb-8">
          {project.skills.map((skill) => (
            <li
              key={skill}
              className="px-3 py-1 text-sm rounded-full bg-sky-500/20 text-sky-300"
            >
              {skill}
            </li>
          ))}
        </ul>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-sky-400 text-slate-900 font-medium px-4 py-3 rounded-lg text-center hover:bg-sky-300 transition"
        >
          View Code on GitHub
        </a>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default ProjectModal;
