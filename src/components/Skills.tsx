import {
  Code2,
  Database,
} from "lucide-react";
import { countProjects, projectCount, skillGroups } from "../data/portfolio";

const skills = [
  {
    name: "React",
    role: "Frontend",
    percentage: "95%",
    width: "95%",
    color: "bg-cyan-400",
    icon: <Code2 size={22} />,
  },
  {
    name: "TypeScript",
    role: "Frontend",
    percentage: "90%",
    width: "90%",
    color: "bg-blue-500",
    icon: <Code2 size={22} />,
  },
  {
    name: "Django",
    role: "Backend",
    percentage: "92%",
    width: "92%",
    color: "bg-green-500",
    icon: <Database size={22} />,
  },
  {
    name: "Python",
    role: "Backend",
    percentage: "95%",
    width: "95%",
    color: "bg-sky-500",
    icon: <Code2 size={22} />,
  },
];

type Props = { onPickSkill: (skill: string) => void };

export default function Skills({ onPickSkill }: Props) {
  return (
    <section id="skills" className="py-20 px-6 bg-[#020817] text-white">

      <h2 className="text-4xl font-bold text-center mb-14">
        Technical Proficiency
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-slate-900/70 border border-slate-700 rounded-3xl p-6 hover:border-sky-500 transition"
          >

            <div className="flex justify-between items-center mb-6">

              <div className="flex items-center gap-4">

                <div className="p-3 rounded-xl bg-slate-800 text-sky-400">
                  {skill.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    {skill.name}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {skill.role}
                  </p>
                </div>

              </div>

              <span className="text-sky-400 font-semibold">
                {skill.percentage}
              </span>

            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">

              <div
                className={`${skill.color} h-full rounded-full`}
                style={{ width: skill.width }}
              ></div>

            </div>

          </div>
        ))}

      </div>

      {/* All skills found in the GitHub repositories */}
      <div className="max-w-6xl mx-auto mt-16">
        <h3 className="text-2xl font-bold text-center mb-2">Skills From My GitHub</h3>
        <p className="text-gray-400 text-center mb-10">
          Choose a skill to see the projects that use it.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-slate-900/70 border border-slate-700 rounded-3xl p-6"
            >
              <h4 className="text-sky-400 font-semibold text-lg mb-4">{group.title}</h4>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const count = countProjects(skill);
                  const chip = "px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-sm";

                  return count > 0 ? (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => onPickSkill(skill)}
                      title={projectCount(count)}
                      className={`${chip} hover:border-sky-400 hover:text-sky-400 transition`}
                    >
                      {skill} <span className="text-sky-400">{count}</span>
                    </button>
                  ) : (
                    <span key={skill} className={chip}>{skill}</span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}