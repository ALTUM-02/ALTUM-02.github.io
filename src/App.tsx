import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";

import Assistant from "./components/Assistant";
import Backdrop from "./components/effects/Backdrop";
import Cursor from "./components/effects/Cursor";
import Navbar from "./components/layout/Navbar";
import ScrollSections from "./components/layout/ScrollSections";
import StatusBar from "./components/layout/StatusBar";
import { profile } from "./data/portfolio";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectsPage from "./pages/ProjectsPage";
import SkillsPage from "./pages/SkillsPage";

const titles: Record<string, string> = {
  "/": "Full-Stack Developer",
  "/projects": "Projects",
  "/skills": "Skills & Experience",
  "/contact": "Contact",
};

function Pages() {
  const location = useLocation();
  // GitHub Pages can add a slash to the end of an address.
  const path = location.pathname.replace(/(.)\/+$/, "$1");

  useEffect(() => {
    document.title = `${profile.firstName} ${profile.lastName} | ${titles[path] ?? "Page Not Found"}`;
  }, [path]);

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      // Jump to the top between pages, once the old one is out of sight.
      onExitComplete={() => window.scrollTo({ top: 0, behavior: "instant" })}
    >
      <motion.main
        key={path}
        initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)", transitionEnd: { clipPath: "none" } }}
        exit={{ opacity: 0, clipPath: "inset(0 0 0 100%)" }}
        transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
        className="relative z-10 min-h-screen pt-[68px] pb-6"
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}

function App() {
  // index.html has already set the theme by the time this runs.
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }, [dark]);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Backdrop dark={dark} />
        <Navbar dark={dark} onToggleTheme={() => setDark(!dark)} />
        <Pages />
        <ScrollSections />
        <Assistant />
        <StatusBar />
        <Cursor />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
