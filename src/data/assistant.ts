import { contact, experiences, profile, projects, projectsLink, searchProjects, skillGroups } from "./portfolio";

export type Reply = { text: string; link?: { to: string; label: string } };

export const suggestions = ["What have you built?", "What are your skills?", "How can I contact you?"];

const list = (items: string[]) => items.map((item) => `• ${item}`).join("\n");

const replies: { words: RegExp; reply: () => Reply }[] = [
  {
    words: /\b(contact|hire|email|phone|whatsapp|reach|call|available)\b/,
    reply: () => ({
      text: `${profile.status}. You can reach me here:\n${list([contact.email, contact.phone, contact.location])}`,
      link: { to: "/contact", label: "Send me a message" },
    }),
  },
  {
    words: /\b(experience|education|study|studying|student|university|school|job|work)\b/,
    reply: () => ({
      text: list(experiences.map(({ title, company, duration }) => `${title}, ${company} (${duration})`)),
      link: { to: "/skills", label: "See my experience" },
    }),
  },
  {
    words: /\b(skills?|technolog(y|ies)|stack|tools?|languages?)\b/,
    reply: () => ({
      text: skillGroups.map(({ title, skills }) => `${title}: ${skills.join(", ")}`).join("\n\n"),
      link: { to: "/skills", label: "See my skills" },
    }),
  },
  {
    words: /\b(projects?|built|build|made|apps?|portfolio)\b/,
    reply: () => ({
      text: `I have built ${projects.length} projects:\n${list(projects.map(({ title }) => title))}`,
      link: { to: "/projects", label: "See my projects" },
    }),
  },
  {
    words: /\b(hi|hello|hey|habari|mambo|who)\b/,
    reply: () => ({ text: `Hi! I'm ${profile.firstName} ${profile.lastName}, a full-stack developer in ${contact.location}.` }),
  },
];

// Ready-made answers from portfolio.ts. Nothing typed here leaves the browser.
export const answer = (question: string): Reply => {
  const text = question.toLowerCase();

  // The longest match wins, so "TypeScript" or "React Router" beats a shorter name.
  const skill = skillGroups
    .flatMap((group) => group.skills)
    .filter((name) => new RegExp(`\\b${name.toLowerCase()}\\b`).test(text))
    .sort((a, b) => b.length - a.length)[0];

  if (skill) {
    const matches = searchProjects(skill).filter((project) => project.skills.includes(skill));
    return matches.length > 0
      ? {
          text: `Yes, I used ${skill} in:\n${list(matches.map(({ title }) => title))}`,
          link: { to: projectsLink(skill), label: `See ${skill} projects` },
        }
      : { text: `Yes, I work with ${skill}.`, link: { to: "/skills", label: "See my skills" } };
  }

  return (
    replies.find(({ words }) => words.test(text))?.reply() ?? {
      text: "I don't have a ready answer for that. Ask about my projects, skills, studies or contact details, or write to me directly.",
      link: { to: "/contact", label: "Write to me" },
    }
  );
};
