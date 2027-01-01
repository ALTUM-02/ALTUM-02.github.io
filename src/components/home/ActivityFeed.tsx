import { useEffect, useState } from "react";
import { Code, FolderPlus, GitCommitHorizontal, GitFork, GitPullRequest, Globe, Star, Tag, type LucideIcon } from "lucide-react";
import { profile } from "../../data/portfolio";
import { getEvents, type GithubEvent } from "../../lib/github";

type Item = { id: string; icon: LucideIcon; color: string; text: string; date: string };

const describe = ({ id, type, created_at, repo, payload }: GithubEvent): Item | null => {
  const name = repo.name.replace(`${profile.github}/`, "");
  const item = (icon: LucideIcon, color: string, text: string) => ({ id, icon, color, text, date: created_at });

  switch (type) {
    case "PushEvent":
      return item(GitCommitHorizontal, "#22c55e", `Pushed to ${name}`);
    case "CreateEvent":
      if (payload.ref_type === "repository") return item(FolderPlus, "#5b87b0", `Created ${name}`);
      return payload.ref_type === "branch" ? item(Code, "#60a5fa", `New branch ${payload.ref} on ${name}`) : null;
    case "WatchEvent":
      return item(Star, "#f59e0b", `Starred ${name}`);
    case "ForkEvent":
      return item(GitFork, "#a78bfa", `Forked ${name}`);
    case "PullRequestEvent":
      return item(GitPullRequest, "#a78bfa", `Pull request ${payload.action} on ${name}`);
    case "ReleaseEvent":
      return item(Tag, "#ff6f00", `New release of ${name}`);
    case "PublicEvent":
      return item(Globe, "#5b87b0", `Made ${name} public`);
    default:
      return null;
  }
};

const timeAgo = (date: string) => {
  const minutes = Math.floor((Date.now() - new Date(date).getTime()) / 60_000);
  if (minutes < 1) return "now";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / 1440)}d ago`;
};

function ActivityFeed() {
  // undefined while loading, null when GitHub could not be reached
  const [items, setItems] = useState<Item[] | null>();

  useEffect(() => {
    let current = true;
    getEvents(profile.github).then((events) => {
      if (!current) return;
      setItems(events && events.map(describe).filter((item) => item !== null).slice(0, 7));
    });
    return () => {
      current = false;
    };
  }, []);

  return (
    <div className="panel overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-panel-line font-mono text-[11px] text-muted">
        <span className="font-bold uppercase">GitHub activity</span>
        <a href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
          @{profile.github}
        </a>
      </div>

      <ul className="px-4 py-4 space-y-2.5 min-h-[230px] font-mono text-xs">
        {items?.map(({ id, icon: Icon, color, text, date }) => (
          <li key={id} className="flex items-start gap-2">
            <Icon size={13} className="mt-0.5 shrink-0" style={{ color }} />
            <span className="flex-1 min-w-0 break-words text-body">{text}</span>
            <span className="shrink-0 text-muted">{timeAgo(date)}</span>
          </li>
        ))}
        {!items?.length && (
          <li className="text-muted">
            {items === undefined && "Loading activity…"}
            {items === null && "GitHub could not be reached just now."}
            {items?.length === 0 && "No public activity in the last few weeks."}
          </li>
        )}
      </ul>
    </div>
  );
}

export default ActivityFeed;
