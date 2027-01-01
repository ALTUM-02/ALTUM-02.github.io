import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { contact, profile } from "../../data/portfolio";

const links = [
  { to: "/", label: "Home", symbol: "⌂" },
  { to: "/projects", label: "Projects", symbol: "◈" },
  { to: "/skills", label: "Skills", symbol: "◉" },
  { to: "/contact", label: "Contact", symbol: "◎" },
];

type Props = { dark: boolean; onToggleTheme: () => void };

function Navbar({ dark, onToggleTheme }: Props) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The open menu covers the page, so stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 h-0.5 z-[70] origin-left bg-linear-to-r from-brand to-accent"
        style={{ scaleX: progress }}
      />

      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-[60] border-b transition-colors duration-500 ${
          scrolled && !open
            ? "bg-panel border-panel-line shadow-lg shadow-black/10 backdrop-blur-xl"
            : "border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between">
          <Link to="/" onClick={() => setOpen(false)} className="group flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-linear-to-br from-brand to-accent flex items-center justify-center text-white font-bold text-sm font-mono shadow-lg transition-transform duration-500 group-hover:rotate-[360deg]">
              {profile.initials}
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-black text-lg tracking-tight gradient-text">{profile.firstName}</span>
              <span className="text-[10px] font-mono tracking-[0.15em] text-muted">&lt;dev /&gt;</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden md:flex items-center gap-1">
            {links.map(({ to, label, symbol }) => (
              <NavLink key={to} to={to} className="relative px-4 py-2 rounded-full group">
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-brand"
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span
                      className={`relative flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                        isActive ? "text-white" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      <span aria-hidden className="font-mono text-xs opacity-60">{symbol}</span>
                      {label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              className="p-2.5 rounded-xl border border-panel-line bg-brand/10 text-brand-ink hover:bg-brand/20 transition-colors dark:bg-yellow-400/10 dark:text-yellow-400 dark:border-yellow-400/20"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link
              to="/contact"
              className="shimmer hidden sm:flex items-center gap-2 px-5 py-2 rounded-full text-sm font-bold text-white bg-linear-to-r from-brand to-[#b54c00] shadow-lg shadow-brand/40"
            >
              Hire Me <ArrowRight size={14} />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="md:hidden p-2.5 rounded-xl text-ink hover:bg-chip transition-colors"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 34px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 34px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 34px)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden fixed inset-0 z-[55] bg-page flex flex-col items-center justify-center"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-6">
              {links.map(({ to, label }, index) => (
                <motion.div
                  key={to}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 + 0.1 }}
                >
                  <NavLink
                    to={to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-4 text-4xl font-black tracking-tight ${isActive ? "text-accent-ink" : "text-body"}`
                    }
                  >
                    <span aria-hidden className="font-mono text-lg text-brand-ink">0{index + 1}</span>
                    {label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="absolute bottom-12 flex flex-col items-center gap-2 font-mono text-xs text-muted">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <span className="w-16 h-px bg-linear-to-r from-brand to-accent" />
              <span>{contact.location}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
