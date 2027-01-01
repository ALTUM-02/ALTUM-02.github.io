import { motion } from "framer-motion";
import { techIcon } from "../../data/techIcons";

type Props = { name: string; category: string; level: number };

function SkillBadge({ name, category, level }: Props) {
  const { icon: Icon, color } = techIcon(name);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="card p-5"
    >
      <div className="flex items-center gap-3 mb-4">
        <span
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}22`, border: `1px solid ${color}55` }}
        >
          <Icon size={20} style={{ color }} />
        </span>
        <div>
          <h3 className="font-bold text-ink">{name}</h3>
          <p className="text-xs text-muted">{category}</p>
        </div>
        <span className="ml-auto font-black text-ink">{level}%</span>
      </div>

      <div className="h-1.5 rounded-full overflow-hidden bg-chip">
        <motion.div
          className="h-full rounded-full origin-left"
          style={{ width: `${level}%`, background: color }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default SkillBadge;
