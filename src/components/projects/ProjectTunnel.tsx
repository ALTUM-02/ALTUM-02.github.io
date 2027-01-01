import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import ProjectModal from "../ProjectModal";
import { categoryColors, categoryOf, type Project } from "../../data/portfolio";
import SkillTag from "./SkillTag";

const arrow =
  "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-brand-ink bg-brand/10 border border-brand/30 disabled:opacity-40";

// One project in focus at a time, with its neighbours shrinking into the distance.
function ProjectTunnel({ projects }: { projects: Project[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Project | null>(null);
  const last = projects.length - 1;

  const goTo = (index: number) => {
    const next = Math.min(Math.max(index, 0), last);
    const card = track.current?.children[next] as HTMLElement | undefined;
    if (!track.current || !card) return;
    track.current.scrollTo({
      left: card.offsetLeft - (track.current.clientWidth - card.offsetWidth) / 2,
      behavior: "smooth",
    });
  };

  // Swiping, dragging the track and the buttons all end up here.
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const onScroll = () => {
      const middle = element.scrollLeft + element.clientWidth / 2;
      const distances = Array.from(element.children, (child) => {
        const card = child as HTMLElement;
        return Math.abs(card.offsetLeft + card.offsetWidth / 2 - middle);
      });
      setActive(distances.indexOf(Math.min(...distances)));
    };
    element.addEventListener("scroll", onScroll, { passive: true });
    return () => element.removeEventListener("scroll", onScroll);
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(active + (event.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <button type="button" className={arrow} disabled={active === 0} onClick={() => goTo(active - 1)}>
          <ArrowLeft size={14} /> Prev
        </button>
        <span role="status" className="font-mono text-sm text-muted">
          {active + 1} / {projects.length}
        </span>
        <button type="button" className={arrow} disabled={active === last} onClick={() => goTo(active + 1)}>
          Next <ArrowRight size={14} />
        </button>
      </div>

      <div
        ref={track}
        tabIndex={0}
        role="group"
        aria-label="Projects, use the left and right arrow keys to move"
        onKeyDown={onKeyDown}
        className="relative flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar py-6 px-[max(0px,calc(50%-170px))]"
      >
        {projects.map((project, index) => {
          const distance = Math.abs(index - active);
          const category = categoryOf(project);
          const color = categoryColors[category];
          return (
            <motion.article
              key={project.title}
              initial={false}
              animate={{ scale: Math.max(1 - distance * 0.1, 0.75), opacity: Math.max(1 - distance * 0.35, 0.3) }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              onClick={() => goTo(index)}
              className="card snap-center shrink-0 w-[min(340px,100%)] min-h-[400px] p-6 flex flex-col overflow-hidden"
              style={{ borderTop: `6px solid ${color}`, boxShadow: distance ? undefined : `0 20px 60px ${color}33` }}
            >
              <span className="self-start px-2.5 py-1 mb-4 rounded-md text-[11px] font-bold tracking-widest uppercase text-ink" style={{ background: `${color}26` }}>
                {category}
              </span>
              <h2 className="text-2xl font-black mb-3 text-ink">{project.title}</h2>
              <p className="text-sm leading-relaxed mb-5 text-body">{project.desc}</p>
              <ul className="flex flex-wrap gap-1.5 mb-6">
                {project.skills.slice(0, 5).map((skill) => (
                  <SkillTag key={skill} skill={skill} />
                ))}
              </ul>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelected(project);
                }}
                aria-label={`View ${project.title}`}
                className="mt-auto py-2.5 rounded-xl text-sm font-bold text-white bg-brand hover:bg-[#4a7ba8] transition-colors"
              >
                View Project
              </button>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}

export default ProjectTunnel;
