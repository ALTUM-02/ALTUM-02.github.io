import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { contact, countProjects, profile, projectCount, projects, technologyCount } from "../../data/portfolio";

const facts = [
  `● ${profile.status}`,
  `◈ ${projectCount(projects.length)} built`,
  `◉ ${technologyCount} technologies`,
  `✓ Django used in ${projectCount(countProjects("Django"))}`,
  `✓ React used in ${projectCount(countProjects("React"))}`,
  `◎ ${contact.location}`,
];

const files: Record<string, string> = {
  "/": "HomePage.tsx",
  "/projects": "ProjectsPage.tsx",
  "/skills": "SkillsPage.tsx",
  "/contact": "ContactPage.tsx",
};

const localTime = () =>
  new Date().toLocaleTimeString("en-GB", { timeZone: profile.timeZone, hour: "2-digit", minute: "2-digit" });

// The bar along the bottom that looks like a code editor's.
function StatusBar() {
  const { pathname } = useLocation();
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(localTime);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % facts.length);
      setTime(localTime());
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      aria-hidden
      className="fixed inset-x-0 bottom-0 z-50 h-6 flex items-center gap-4 pr-3 bg-[#0d1117] border-t border-brand/40 font-mono text-[10px] text-slate-400 whitespace-nowrap select-none pointer-events-none"
    >
      <span className="h-full px-3 flex items-center bg-brand text-white font-bold">⎇ main</span>
      <span className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="block text-slate-300"
          >
            {facts[index]}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="hidden sm:inline">src/pages/{files[pathname] ?? "NotFoundPage.tsx"}</span>
      <span>Dodoma {time}</span>
      <span className="hidden sm:inline text-[#7fb0dd] font-bold">TypeScript React</span>
    </div>
  );
}

export default StatusBar;
