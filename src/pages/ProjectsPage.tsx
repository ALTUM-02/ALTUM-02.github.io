import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GalleryHorizontal, Grid3X3, Layers, Search } from "lucide-react";
import PageHeader from "../components/PageHeader";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectTunnel from "../components/projects/ProjectTunnel";
import {
  categories, categoryColors, categoryOf, countProjects, projectCount, projects, searchProjects, type Category,
} from "../data/portfolio";

const stats = [
  { label: "Projects", value: projects.length },
  { label: "With Django", value: countProjects("Django") },
  { label: "With React", value: countProjects("React") },
  { label: "REST APIs", value: countProjects("Django REST Framework") },
];

const views = [
  { name: "Grid", icon: Grid3X3 },
  { name: "Tunnel", icon: GalleryHorizontal },
] as const;

const inCategory = (category: Category) =>
  projects.filter((project) => category === "All" || categoryOf(project) === category);

function ProjectsPage() {
  const [params, setParams] = useSearchParams();
  const [category, setCategory] = useState<Category>("All");
  const [view, setView] = useState<"Grid" | "Tunnel">("Grid");

  // The search lives in the address, so links from the Skills page can fill it in.
  const query = params.get("q") ?? "";
  const matches = searchProjects(query);
  const visible = inCategory(category).filter((project) => matches.includes(project));

  return (
    <div className="max-w-7xl mx-auto px-4 pt-16 pb-24">
      <PageHeader icon={Layers} label="Portfolio" title={<>My <span className="gradient-text">Projects</span></>}>
        Web apps, APIs and learning projects built with Django and React.
      </PageHeader>

      <dl className="grid grid-cols-2 gap-y-4 sm:flex sm:justify-center mb-12">
        {stats.map(({ label, value }) => (
          <div key={label} className="flex flex-col-reverse px-6 py-2 text-center border-card-line sm:border-l sm:first:border-l-0">
            <dt className="text-[11px] font-bold tracking-wider uppercase text-muted">{label}</dt>
            <dd className="text-3xl font-black text-ink">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((name) => {
            const active = name === category;
            return (
              <button
                key={name}
                type="button"
                onClick={() => setCategory(name)}
                aria-pressed={active}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold text-ink transition-colors"
                style={{
                  background: active ? `${categoryColors[name]}40` : "var(--card)",
                  border: `1px solid ${active ? categoryColors[name] : "var(--card-line)"}`,
                }}
              >
                {name}
                <span className="px-1.5 rounded-full text-[11px] font-mono bg-chip text-body">{inCategory(name).length}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search size={16} aria-hidden className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={({ target }) => setParams(target.value ? { q: target.value } : {}, { replace: true })}
              aria-label="Search projects by name or skill"
              placeholder="Search by name or skill"
              className="w-full py-2.5 pl-10 pr-3 rounded-xl text-sm bg-card border border-card-line text-ink placeholder:text-muted focus:outline-none focus:border-brand-ink"
            />
          </div>

          <div className="flex gap-1 p-1 rounded-xl bg-card border border-card-line">
            {views.map(({ name, icon: Icon }) => (
              <button
                key={name}
                type="button"
                onClick={() => setView(name)}
                aria-pressed={view === name}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  view === name ? "bg-brand text-white" : "text-muted hover:text-ink"
                }`}
              >
                <Icon size={13} /> {name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p role="status" className="h-6 mb-5 text-sm text-muted">
        {(query.trim() || category !== "All") &&
          (visible.length > 0
            ? `${projectCount(visible.length)} found`
            : "No projects found. Try another category, or a skill such as Django or React.")}
      </p>

      {view === "Tunnel" && visible.length > 0 ? (
        // A new key starts the tunnel at the first card whenever the list changes.
        <ProjectTunnel key={visible.map((project) => project.title).join()} projects={visible} />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div
                key={project.title}
                layout="position"
                className="md:h-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
                transition={{ delay: index * 0.04, type: "spring", stiffness: 220, damping: 24 }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

export default ProjectsPage;
