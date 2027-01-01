import { useId, useState, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronDown, MessageCircle } from "lucide-react";
import { categoryColors, categoryOf, slugOf, type Project } from "../../data/portfolio";
import SkillTag from "./SkillTag";

type Props = { project: Project; index: number };

function ProjectCard({ project, index }: Props) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const category = categoryOf(project);
  const color = categoryColors[category];

  // The card tilts towards the mouse, and a glow follows it.
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 300, damping: 30 };
  const rotateX = useSpring(useTransform(y, [0, 1], [6, -6]), spring);
  const rotateY = useSpring(useTransform(x, [0, 1], [-6, 6]), spring);
  const glowX = useTransform(x, [0, 1], ["0%", "100%"]);
  const glowY = useTransform(y, [0, 1], ["0%", "100%"]);
  const glow = useMotionTemplate`radial-gradient(circle 160px at ${glowX} ${glowY}, ${color}40, transparent)`;

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width);
    y.set((event.clientY - box.top) / box.height);
  };

  const onPointerLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.article
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className="group card relative overflow-hidden h-full flex flex-col p-5 shadow-sm hover:shadow-2xl transition-shadow duration-300"
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ background: glow }}
      />
      <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: color }} />

      <div className="relative flex items-center justify-between mb-4">
        <span
          className="px-2.5 py-1 rounded-md text-[11px] font-bold tracking-widest uppercase text-ink"
          style={{ background: `${color}26`, border: `1px solid ${color}66` }}
        >
          {category}
        </span>
        <span aria-hidden className="font-mono text-[11px] text-muted">{String(index + 1).padStart(2, "0")}</span>
      </div>

      <h2 className="relative text-xl font-black leading-tight mb-2 text-ink">{project.title}</h2>
      <p className="relative text-sm leading-relaxed mb-4 text-body">{project.desc}</p>

      <ul className="relative flex flex-wrap gap-1.5 mb-5">
        {project.skills.slice(0, 4).map((skill) => (
          <SkillTag key={skill} skill={skill} />
        ))}
        {project.skills.length > 4 && !open && (
          <li className="px-2 py-0.5 text-[11px] font-mono text-muted">+{project.skills.length - 4}</li>
        )}
      </ul>

      <div className="relative mt-auto pt-4 border-t border-card-line flex items-center justify-between">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "Hide" : "View"} details of ${project.title}`}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand hover:bg-[#4a7ba8] transition-colors"
        >
          {open ? "Hide Details" : "View Details"}
          <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        <Link
          to="/contact"
          aria-label={`Ask me about ${project.title}`}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-muted hover:text-ink transition-colors"
        >
          <MessageCircle size={14} /> Ask
        </Link>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={detailsId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative overflow-hidden"
          >
            <div className="mt-4 p-4 rounded-xl font-mono text-[11px] leading-relaxed bg-green-600/5 border border-green-600/25 text-body">
              <p className="mb-2 font-bold break-words text-green-700 dark:text-green-400">
                $ project --info {slugOf(project)}
              </p>
              <ul className="space-y-1 mb-2">
                {project.details.map((detail) => (
                  <li key={detail}>→ {detail}</li>
                ))}
              </ul>
              <p>
                <span className="text-green-700 dark:text-green-400">stack:</span> {project.skills.join(", ")}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default ProjectCard;
