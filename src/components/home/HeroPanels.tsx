import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { countProjects, profile, projects, skillGroups, slugOf } from "../../data/portfolio";

const topSkills = skillGroups
  .flatMap((group) => group.skills)
  .map((name) => ({ name, count: countProjects(name) }))
  .sort((a, b) => b.count - a.count)
  .slice(0, 5);

const clock = () => new Date().toLocaleTimeString("en-GB", { timeZone: profile.timeZone });

// Small terminal-style windows in the corners of the home screen, filled from portfolio.ts.
function HeroPanels() {
  const [time, setTime] = useState(clock);
  const [index, setIndex] = useState(0);
  const project = projects[index];

  useEffect(() => {
    const timer = setInterval(() => setTime(clock()), 1000);
    const rotate = setInterval(() => setIndex((current) => (current + 1) % projects.length), 4000);
    return () => {
      clearInterval(timer);
      clearInterval(rotate);
    };
  }, []);

  return (
    <div aria-hidden className="hidden xl:block font-mono text-[10px] text-body select-none pointer-events-none">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-5 w-64 z-10 panel overflow-hidden"
      >
        <div className="flex items-center gap-1 px-3 py-2 border-b border-panel-line">
          {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
            <span key={color} className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
          ))}
          <span className="flex-1 text-center font-bold">martin@portfolio</span>
          <span className="text-muted">{time}</span>
        </div>
        <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-3 py-2.5 h-28">
          <p className="mb-1.5 font-bold text-green-700 dark:text-green-400">$ open {slugOf(project)}</p>
          {project.details.map((detail) => (
            <p key={detail} className="leading-relaxed">→ {detail}</p>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8 }}
        className="absolute top-24 right-5 w-56 z-10 panel overflow-hidden"
      >
        <div className="flex justify-between px-3 py-2 border-b border-panel-line">
          <span className="font-bold">most used</span>
          <span className="text-muted">projects</span>
        </div>
        <div className="px-3 py-2.5 space-y-2">
          {topSkills.map(({ name, count }) => (
            <div key={name} className="flex items-center gap-2">
              <span className="w-20 truncate">{name}</span>
              <span className="flex-1 h-1 rounded-full bg-chip overflow-hidden">
                <motion.span
                  className="block h-full origin-left rounded-full bg-linear-to-r from-brand to-accent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: count / projects.length }}
                  transition={{ delay: 2, duration: 1 }}
                />
              </span>
              <span className="text-muted">{count}/{projects.length}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default HeroPanels;
