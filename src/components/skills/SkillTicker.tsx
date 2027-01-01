import { skillGroups } from "../../data/portfolio";
import { techIcon } from "../../data/techIcons";

const skills = skillGroups.flatMap((group) => group.skills);

// The list is drawn twice so the loop has no visible join.
function SkillTicker() {
  return (
    <div aria-hidden className="panel overflow-hidden py-3 mb-20 mask-x-from-90%">
      <div className="flex w-max animate-[ticker_40s_linear_infinite]">
        {[...skills, ...skills].map((skill, index) => {
          const { icon: Icon, color } = techIcon(skill);
          return (
            <span key={index} className="flex items-center gap-2 px-5 font-mono text-xs text-body border-r border-panel-line">
              <Icon size={14} style={{ color }} /> {skill}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default SkillTicker;
