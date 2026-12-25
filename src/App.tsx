import { useState } from "react";
import { motion, MotionConfig, useScroll } from "framer-motion";

import Background from "./components/Background";
import ModernCursor from "./components/ModernCursor";

import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Home from "./sections/Home";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Skills from "./components/Skills";
import Contact from "./sections/Contact";
import Experience from "./components/Experience";

function App() {
  const { scrollYProgress } = useScroll();
  const [query, setQuery] = useState("");

  const showProjectsUsing = (skill: string) => {
    setQuery(skill);
    document.getElementById("projects")?.scrollIntoView();
  };

  return (
    <MotionConfig reducedMotion="user">
    {/* Outside the page wrapper so it stays above the project popup */}
    <ModernCursor />

    <div className="relative isolate bg-white text-black dark:bg-slate-900 dark:text-white transition-colors duration-300 overflow-hidden">

      {/* 🔥 Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 w-full h-1 origin-left bg-sky-400 z-[999]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* 🔥 Effects */}
      <Background />

      {/* 🔥 Navbar */}
      <Navbar />

      {/* 🔥 Sections */}
      <Hero />
      <Home />
      <About />
      <Projects query={query} onQueryChange={setQuery} />
      <Contact />
      <Experience />
      <Skills onPickSkill={showProjectsUsing} />
    </div>
    </MotionConfig>
  );
}

export default App;