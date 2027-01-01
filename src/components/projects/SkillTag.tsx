import { techIcon } from "../../data/techIcons";

function SkillTag({ skill }: { skill: string }) {
  const { icon: Icon, color } = techIcon(skill);
  return (
    <li className="flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-mono bg-chip text-body">
      <Icon size={11} style={{ color }} /> {skill}
    </li>
  );
}

export default SkillTag;
