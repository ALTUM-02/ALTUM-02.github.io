import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import ProjectModal from "../components/ProjectModal";
import { fadeUp } from "../data/animations";
import { projectCount, searchProjects, type Project } from "../data/portfolio";

type Props = {
  query: string;
  onQueryChange: (query: string) => void;
};

function Projects({ query, onQueryChange }: Props) {
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = searchProjects(query);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        {/* 🔹 Title */}
        <motion.h2
          className="text-3xl md:text-4xl text-center text-sky-400 font-bold mb-8"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          My Projects
        </motion.h2>

        {/* 🔹 Search */}
        <div className="max-w-md mx-auto mb-12">
          <div className="relative">
            <Search
              size={18}
              aria-hidden
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              aria-label="Search projects by name or skill"
              placeholder="Search by name or skill"
              className="w-full py-3 pl-11 pr-4 rounded-xl bg-slate-800 text-white placeholder:text-gray-400 border border-slate-700 focus:outline-none focus:border-sky-400"
            />
          </div>

          <p role="status" className="mt-3 h-6 text-sm text-center text-gray-600 dark:text-gray-400">
            {query.trim() &&
              (visible.length > 0
                ? `${projectCount(visible.length)} found`
                : "No projects found. Try a skill such as Django or React.")}
          </p>
        </div>

        {/* 🔹 Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visible.map((project) => (
            <motion.div
              key={project.title}
              className="project-card bg-slate-800 text-white p-6 rounded-xl flex flex-col justify-between"
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 10px 30px rgba(0,0,0,0.3)",
              }}
            >
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {project.title}
                </h3>

                <p className="text-gray-400 mb-4">
                  {project.desc}
                </p>

                <p className="text-sm text-sky-400 mb-6">
                  {project.skills.slice(0, 4).join(" • ")}
                </p>
              </div>

              {/* 🔹 Button */}
              <button
                type="button"
                onClick={() => setSelected(project)}
                aria-label={`View ${project.title}`}
                className="mt-auto bg-sky-400 text-slate-900 px-4 py-2 rounded-lg text-center hover:bg-sky-300 transition"
              >
                View Project
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
