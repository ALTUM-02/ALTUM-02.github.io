import type { IconType } from "react-icons";
import {
  SiAxios, SiCss, SiDjango, SiFramer, SiGit, SiGithub, SiHtml5, SiJavascript, SiJsonwebtokens,
  SiPython, SiReact, SiReactrouter, SiSqlite, SiTailwindcss, SiTypescript, SiVite,
} from "react-icons/si";
import { VscCode, VscVscode } from "react-icons/vsc";

type TechIcon = { icon: IconType; color: string };

const icons: Record<string, TechIcon> = {
  Python: { icon: SiPython, color: "#4b8bbe" },
  Django: { icon: SiDjango, color: "#2ba977" },
  "Django REST Framework": { icon: SiDjango, color: "#d9534f" },
  JWT: { icon: SiJsonwebtokens, color: "#d63aff" },
  SQLite: { icon: SiSqlite, color: "#3f9fd8" },
  React: { icon: SiReact, color: "#22b8dc" },
  TypeScript: { icon: SiTypescript, color: "#3b8bdb" },
  JavaScript: { icon: SiJavascript, color: "#d9b600" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#22b0d6" },
  HTML: { icon: SiHtml5, color: "#e8603c" },
  CSS: { icon: SiCss, color: "#9b6bd6" },
  "React Router": { icon: SiReactrouter, color: "#e5484d" },
  Axios: { icon: SiAxios, color: "#7c5ce8" },
  "Framer Motion": { icon: SiFramer, color: "#e0409a" },
  Git: { icon: SiGit, color: "#f05033" },
  GitHub: { icon: SiGithub, color: "#8b949e" },
  Vite: { icon: SiVite, color: "#8f6bff" },
  "VS Code": { icon: VscVscode, color: "#2f9be8" },
};

// A skill added later without an icon still gets a sensible one.
export const techIcon = (skill: string): TechIcon =>
  icons[skill] ?? { icon: VscCode, color: "#5b87b0" };
