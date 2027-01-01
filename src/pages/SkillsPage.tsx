import { Link, useNavigate } from "react-router-dom";
import { Award } from "lucide-react";
import PageHeader from "../components/PageHeader";
import SkillBadge from "../components/skills/SkillBadge";
import SkillTicker from "../components/skills/SkillTicker";
import SkillUniverse from "../components/skills/SkillUniverse";
import TimelineItem from "../components/skills/TimelineItem";
import { countProjects, experiences, proficiency, projectCount, projectsLink, skillGroups } from "../data/portfolio";
import { techIcon } from "../data/techIcons";

const heading = "text-2xl md:text-3xl font-black text-center text-ink";

function SkillsPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto px-4 pt-16 pb-24">
      <div id="overview">
        <PageHeader icon={Award} label="Expertise" title={<>Skills & <span className="gradient-text">Experience</span></>}>
          The tools I build with, the projects that use them, and where I am studying and working.
        </PageHeader>
        <SkillTicker />
      </div>

      <section id="universe" className="mb-24">
        <h2 className={heading}>Skill <span className="gradient-text">Universe</span></h2>
        <p className="mt-2 mb-8 text-center text-sm text-muted">Drag to look around. Choose a skill to see the projects that use it.</p>
        <SkillUniverse onPick={(skill) => navigate(projectsLink(skill))} />
      </section>

      <section id="proficiency" className="mb-24">
        <h2 className={`${heading} mb-10`}>Technical <span className="gradient-text">Proficiency</span></h2>
        <div className="grid md:grid-cols-2 gap-5 mb-16">
          {proficiency.map((skill) => (
            <SkillBadge key={skill.name} {...skill} />
          ))}
        </div>

        <h3 className="text-xl font-black text-center mb-8 text-ink">Skills From My Projects</h3>
        <div className="grid md:grid-cols-3 gap-5">
          {skillGroups.map((group) => (
            <div key={group.title} className="card p-6">
              <h4 className="font-bold text-lg mb-4 text-accent-ink">{group.title}</h4>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const { icon: Icon, color } = techIcon(skill);
                  const count = countProjects(skill);
                  const chip = "flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm bg-chip text-body border border-card-line";
                  return (
                    <li key={skill}>
                      {count > 0 ? (
                        <Link
                          to={projectsLink(skill)}
                          aria-label={`${skill}, used in ${projectCount(count)}`}
                          className={`${chip} hover:border-brand-ink hover:text-ink transition-colors`}
                        >
                          <Icon size={14} style={{ color }} /> {skill}
                          <span className="font-mono text-xs text-brand-ink">{count}</span>
                        </Link>
                      ) : (
                        <span className={chip}><Icon size={14} style={{ color }} /> {skill}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="experience">
        <h2 className={`${heading} mb-12`}>Experience & <span className="gradient-text">Education</span></h2>
        <ol className="max-w-3xl mx-auto">
          {experiences.map((item, index) => (
            <TimelineItem key={item.title} item={item} last={index === experiences.length - 1} />
          ))}
        </ol>
      </section>
    </div>
  );
}

export default SkillsPage;
