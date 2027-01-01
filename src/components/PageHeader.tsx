import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type Props = { icon: LucideIcon; label: string; title: ReactNode; children: ReactNode };

function PageHeader({ icon: Icon, label, title, children }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-14"
    >
      <p className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full text-xs font-bold tracking-widest uppercase bg-brand/10 border border-brand/30 text-brand-ink">
        <Icon size={12} /> {label}
      </p>
      <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight text-ink">{title}</h1>
      <p className="text-base md:text-lg max-w-2xl mx-auto text-muted">{children}</p>
    </motion.div>
  );
}

export default PageHeader;
