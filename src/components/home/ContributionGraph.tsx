import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile } from "../../data/portfolio";
import { getContributions, type ContributionDay } from "../../lib/github";

const levels = [
  "bg-black/5 dark:bg-white/5",
  "bg-[#9be9a8] dark:bg-[#0e4429]",
  "bg-[#40c463] dark:bg-[#006d32]",
  "bg-[#30a14e] dark:bg-[#26a641]",
  "bg-[#216e39] dark:bg-[#39d353]",
];

const monthOf = (day?: ContributionDay | null) =>
  day && new Date(day.date).toLocaleDateString("en", { month: "short", timeZone: "UTC" });

// Columns are weeks starting on Sunday, like the calendar on GitHub.
const toWeeks = (days: ContributionDay[]) => {
  const blanks = new Date(days[0].date).getUTCDay();
  const cells = [...Array<null>(blanks).fill(null), ...days];
  return Array.from({ length: Math.ceil(cells.length / 7) }, (_, week) => cells.slice(week * 7, week * 7 + 7));
};

function ContributionGraph() {
  const [days, setDays] = useState<ContributionDay[] | null>();

  useEffect(() => {
    let current = true;
    getContributions(profile.github).then((result) => {
      if (current) setDays(result?.length ? result : null);
    });
    return () => {
      current = false;
    };
  }, []);

  const link = (
    <a
      href={`https://github.com/${profile.github}`}
      target="_blank"
      rel="noopener noreferrer"
      className="font-mono text-[11px] text-brand-ink hover:underline"
    >
      github.com/{profile.github}
    </a>
  );

  if (!days) {
    return (
      <div className="flex flex-wrap justify-between gap-2 text-sm text-muted">
        {days === undefined ? "Loading contributions…" : "The contribution calendar could not be loaded just now."}
        {link}
      </div>
    );
  }

  const weeks = toWeeks(days);
  const total = days.reduce((sum, { count }) => sum + count, 0);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <p className="text-sm font-semibold text-body">{total.toLocaleString("en")} contributions in the last year</p>
        {link}
      </div>

      <div className="overflow-x-auto pb-2" tabIndex={0} role="img" aria-label={`GitHub calendar: ${total} contributions in the last year`}>
        <div className="flex gap-1 w-max mx-auto">
          {weeks.map((week, index) => {
            const month = monthOf(week.find(Boolean));
            const isNewMonth = month !== monthOf(weeks[index - 1]?.find(Boolean));
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.4 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.015 }}
                className="flex flex-col gap-1"
              >
                <span className="h-3 w-3 font-mono text-[9px] leading-3 whitespace-nowrap text-muted">
                  {isNewMonth && index < weeks.length - 2 && month}
                </span>
                {week.map((day, row) => (
                  <span
                    key={row}
                    title={day ? `${day.count} on ${day.date}` : undefined}
                    className={`w-3 h-3 rounded-sm ${day ? levels[day.level] : ""}`}
                  />
                ))}
              </motion.div>
            );
          })}
        </div>
      </div>

      <div aria-hidden className="flex items-center justify-end gap-1 mt-2 font-mono text-[10px] text-muted">
        <span className="mr-1">Less</span>
        {levels.map((level) => (
          <span key={level} className={`w-2.5 h-2.5 rounded-sm ${level}`} />
        ))}
        <span className="ml-1">More</span>
      </div>
    </div>
  );
}

export default ContributionGraph;
