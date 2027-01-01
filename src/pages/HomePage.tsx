import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Code, Globe, Lightbulb, Rocket, Server, Sparkles, TrendingUp, Wrench, Zap } from "lucide-react";
import Background from "../components/Background";
import Waveform from "../components/effects/Waveform";
import ActivityFeed from "../components/home/ActivityFeed";
import ContributionGraph from "../components/home/ContributionGraph";
import Counter from "../components/home/Counter";
import HeroPanels from "../components/home/HeroPanels";
import Terminal from "../components/home/Terminal";
import TypingText from "../components/home/TypingText";
import { profile, projects, skillGroups, technologyCount } from "../data/portfolio";
import { socials } from "../data/socials";
import { techIcon } from "../data/techIcons";

const focus = [
  { label: "Web Apps", icon: Globe },
  { label: "REST APIs", icon: Server },
  { label: "React", icon: Code },
  { label: "Django", icon: Wrench },
];

const floatingIcons = [
  { name: "React", left: "12%", top: "24%", size: 34 },
  { name: "Django", left: "82%", top: "62%", size: 32 },
  { name: "Python", left: "22%", top: "48%", size: 26 },
  { name: "TypeScript", left: "74%", top: "20%", size: 26 },
  { name: "Tailwind CSS", left: "90%", top: "44%", size: 28 },
  { name: "Git", left: "6%", top: "44%", size: 24 },
];

const stats = [
  { label: "Projects Built", value: <Counter value={projects.length} />, icon: Rocket, tone: "text-brand-ink" },
  { label: "Technologies", value: <Counter value={technologyCount} />, icon: Zap, tone: "text-accent-ink" },
  { label: "Years Learning", value: <><Counter value={1} />+</>, icon: Code, tone: "text-brand-ink" },
  { label: "Growth Mindset", value: "∞", icon: TrendingUp, tone: "text-accent-ink" },
];

const groupIcons = [Server, Code, Wrench];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

function HomePage() {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <>
      <section
        id="home"
        ref={hero}
        className="hero-glow relative min-h-svh -mt-[68px] pt-24 pb-28 flex items-center justify-center overflow-hidden"
      >
        <motion.div aria-hidden className="absolute inset-0" style={{ opacity: fade }}>
          <Background className="absolute inset-0 opacity-60" />
          {floatingIcons.map(({ name, left, top, size }, index) => {
            const { icon: Icon, color } = techIcon(name);
            return (
              <motion.span
                key={name}
                className="hidden md:block absolute opacity-50"
                style={{ left, top, color }}
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
              >
                <Icon size={size} />
              </motion.span>
            );
          })}
          <div className="absolute inset-x-0 bottom-6 opacity-40">
            <Waveform />
          </div>
        </motion.div>

        <HeroPanels />

        <motion.div className="relative z-10 w-full max-w-4xl px-6 text-center" style={{ scale }}>
          <motion.p
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-7 rounded-full text-sm font-medium border border-brand/40 bg-brand/10 text-brand-ink"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <Sparkles size={14} /> {profile.status}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.1] tracking-tight mb-5 text-ink"
          >
            {profile.firstName} <span className="gradient-text">{profile.lastName}</span>
          </motion.h1>

          <p className="text-base md:text-xl mb-9 text-body">
            <TypingText text={profile.roles} />
          </p>

          <ul className="flex flex-wrap justify-center gap-3 mb-10">
            {focus.map(({ label, icon: Icon }, index) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.07 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border border-card-line bg-card text-body"
              >
                <Icon size={15} className="text-accent-ink" /> {label}
              </motion.li>
            ))}
          </ul>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/projects"
              className="shimmer flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-bold text-white bg-brand shadow-[0_0_24px_rgba(59,103,144,0.5)] hover:scale-105 transition-transform"
            >
              View Projects <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full text-sm font-bold border-2 border-brand-ink/60 text-brand-ink hover:bg-brand/15 hover:scale-105 transition"
            >
              Contact Me
            </Link>
          </div>

          <ul className="flex flex-wrap justify-center gap-3 mt-10">
            {socials.map(({ name, href, icon: Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  aria-label={name}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="block p-3 rounded-xl border border-card-line bg-card text-muted hover:text-brand-ink hover:border-brand-ink hover:-translate-y-1 transition"
                >
                  <Icon size={20} />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      <section id="terminal" className="max-w-6xl mx-auto px-4 py-16 grid lg:grid-cols-3 gap-5">
        <motion.div {...reveal} className="lg:col-span-2 min-w-0">
          <Terminal />
        </motion.div>
        <motion.div {...reveal} className="min-w-0">
          <ActivityFeed />
        </motion.div>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-4 py-20">
        <motion.div {...reveal} className="text-center mb-16">
          <p className="inline-block px-3 py-1 mb-4 rounded-full border border-brand/40 bg-brand/10 font-mono text-xs tracking-[0.25em] uppercase text-brand-ink">
            About me
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-ink">
            Building Digital Solutions for <span className="gradient-text">Real-World Impact</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div {...reveal} className="space-y-5 leading-relaxed text-body">
            <h3 className="text-2xl font-bold text-ink">Passionate Software Developer</h3>
            <p>
              I'm an engineering student at the University of Dodoma and a{" "}
              <strong className="text-brand-ink">full-stack developer</strong> focused on building modern, scalable, and
              user-friendly applications. I enjoy turning ideas into real digital solutions that solve everyday problems.
            </p>
            <p>
              My experience includes working with web technologies, APIs, and backend systems, mostly with{" "}
              <strong className="text-accent-ink">React and Django</strong>. I am constantly learning and improving my
              skills to stay updated with modern tools and best practices in software development.
            </p>
            <div className="card p-6">
              <h4 className="flex items-center gap-2 mb-2 font-bold text-accent-ink">
                <Lightbulb size={16} /> My Vision
              </h4>
              <p className="text-sm">
                To build impactful software that improves lives, supports businesses, and contributes to the growth of
                technology in my community.
              </p>
            </div>
          </motion.div>

          <motion.dl {...reveal} className="grid grid-cols-2 gap-4">
            {stats.map(({ label, value, icon: Icon, tone }) => (
              <div key={label} className="card p-6 flex flex-col-reverse items-center text-center hover:-translate-y-1 transition-transform">
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mb-1 text-4xl font-black text-ink">
                  <Icon aria-hidden size={36} className={`mx-auto mb-3 ${tone}`} />
                  {value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      <section id="stack" className="max-w-6xl mx-auto px-4 pb-24 space-y-10">
        <motion.div {...reveal} className="card p-6">
          <ContributionGraph />
        </motion.div>

        <motion.div {...reveal} className="card p-8 md:p-10">
          <h2 className="text-2xl font-black mb-10 text-center text-ink">Tech Stack</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {skillGroups.map(({ title, skills }, index) => {
              const Icon = groupIcons[index] ?? Wrench;
              return (
                <div key={title} className="text-center">
                  <span className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-brand/15 border border-brand/30 text-brand-ink">
                    <Icon size={26} />
                  </span>
                  <h3 className="font-bold mb-4 text-ink">{title}</h3>
                  <ul className="flex flex-wrap justify-center gap-2">
                    {skills.map((skill) => (
                      <li key={skill} className="px-3 py-1.5 rounded-full text-xs font-medium bg-chip text-body">{skill}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default HomePage;
