import { motion } from "framer-motion";
import { Briefcase, Calendar, GraduationCap, MapPin } from "lucide-react";
import type { Experience } from "../../data/portfolio";

type Props = { item: Experience; last: boolean };

function TimelineItem({ item, last }: Props) {
  const work = item.type === "work";
  const Icon = work ? Briefcase : GraduationCap;
  const tone = work ? "text-brand-ink border-brand-ink" : "text-accent-ink border-accent-ink";

  return (
    <motion.li
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-4 md:gap-6"
    >
      <div className="flex flex-col items-center">
        <span className={`w-11 h-11 shrink-0 rounded-full border-2 bg-page flex items-center justify-center ${tone}`}>
          <Icon size={18} />
        </span>
        {!last && <span className="w-px flex-1 mt-2 bg-linear-to-b from-accent to-brand/30" />}
      </div>

      <div className="card flex-1 min-w-0 p-6 mb-8">
        <span className={`inline-block px-3 py-1 mb-3 rounded-full border text-xs font-bold ${tone}`}>
          {work ? "Work" : "Education"}
        </span>
        <h3 className="text-xl font-black text-ink">{item.title}</h3>
        <p className={`mt-1 mb-3 font-semibold ${work ? "text-brand-ink" : "text-accent-ink"}`}>{item.company}</p>
        <div className="flex flex-wrap gap-x-5 gap-y-1 mb-4 text-xs text-muted">
          <span className="flex items-center gap-1.5"><Calendar size={13} /> {item.duration}</span>
          <span className="flex items-center gap-1.5"><MapPin size={13} /> {item.location}</span>
        </div>
        <p className="text-sm leading-relaxed text-body">{item.description}</p>
      </div>
    </motion.li>
  );
}

export default TimelineItem;
