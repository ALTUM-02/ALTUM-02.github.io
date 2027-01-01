import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { contact, experiences, profile, projects, skillGroups, slugOf } from "../../data/portfolio";

// Every command prints real details from portfolio.ts.
const sessions = [
  {
    folder: "~",
    command: "cat about.txt",
    output: [
      `${profile.firstName} ${profile.lastName}`,
      profile.roles,
      ...experiences.map(({ title, company }) => `${title}, ${company}`),
      `✓ ${profile.status}`,
    ],
  },
  { folder: "~/projects", command: "ls", output: projects.map((project) => `${slugOf(project)}/`) },
  ...skillGroups.slice(0, 2).map(({ title, skills }) => ({
    folder: "~/skills",
    command: `cat ${title.toLowerCase()}.txt`,
    output: Array.from({ length: Math.ceil(skills.length / 3) }, (_, row) =>
      skills.slice(row * 3, row * 3 + 3).join(", ")
    ),
  })),
  {
    folder: "~",
    command: "cat contact.txt",
    output: [`email     ${contact.email}`, `phone     ${contact.phone}`, `location  ${contact.location}`],
  },
];

const TICK_MS = 50;
const PAUSE = 12;
const LINE_TICKS = 5;
const HOLD = 70;

function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  const reduced = useReducedMotion();
  // One clock drives it all: type the command, pause, print each line, hold, move on.
  const [{ index, tick }, setState] = useState({ index: 0, tick: 0 });
  const { folder, command, output } = sessions[index];

  useEffect(() => {
    if (!visible || reduced) return;
    const id = setInterval(() => {
      setState((state) => {
        const { command, output } = sessions[state.index];
        const end = command.length + PAUSE + output.length * LINE_TICKS + HOLD;
        return state.tick < end
          ? { ...state, tick: state.tick + 1 }
          : { index: (state.index + 1) % sessions.length, tick: 0 };
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [visible, reduced]);

  const typed = reduced ? command : command.slice(0, tick);
  const lines = reduced ? output.length : Math.max(0, Math.floor((tick - command.length - PAUSE) / LINE_TICKS));

  return (
    <div ref={ref} className="rounded-2xl overflow-hidden bg-[#0a0f1e] border border-brand/40 shadow-xl shadow-brand/10">
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-brand/30 bg-black/25">
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
          <span key={color} className="w-3 h-3 rounded-full" style={{ background: color }} />
        ))}
        <span className="flex-1 text-center font-mono text-[11px] text-slate-400">martin@portfolio</span>
      </div>

      <div className="px-5 py-4 min-h-[230px] font-mono text-xs leading-loose text-slate-300">
        <p className="break-words">
          <span className="text-green-400 font-bold">martin@portfolio:{folder}$</span>{" "}
          <span className="text-white">{typed}</span>
          <span className="inline-block w-[7px] h-3.5 ml-0.5 align-middle bg-green-400 animate-pulse" />
        </p>
        {output.slice(0, lines).map((line) => (
          <p key={line} className={`whitespace-pre-wrap break-words ${line.startsWith("✓") ? "text-green-400" : ""}`}>
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export default Terminal;
