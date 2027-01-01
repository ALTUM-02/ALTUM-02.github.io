export const profile = {
  firstName: "Martin",
  lastName: "George",
  initials: "MG",
  github: "ALTUM-02",
  roles: "Full-Stack Developer · Problem Solver · Creator",
  status: "Open to new projects",
  timeZone: "Africa/Dar_es_Salaam",
};

export type Project = {
  title: string;
  desc: string;
  details: string[];
  skills: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

// `skills` lists what each project's code really uses. The skill counts and
// the project search are both worked out from it, so this is the only list to edit.
export const projects: Project[] = [
  {
    title: "E-Learning Platform",
    desc: "Lessons that combine images, audio, video and PDF, with quizzes, saved results and feedback. A React dashboard talks to a Django API.",
    details: ["Lessons with an image, audio, video and PDF", "Multiple-choice quizzes with saved scores", "JWT sign-in and student feedback"],
    skills: ["Python", "Django", "Django REST Framework", "JWT", "SQLite", "React", "TypeScript", "Tailwind CSS", "React Router", "Axios", "Vite"],
  },
  {
    title: "On Market",
    desc: "An online marketplace backend with separate API apps for accounts, products, carts and orders.",
    details: ["API routes for sign-in, products, cart and orders", "Products with prices, stock and images", "Orders with a total and a status"],
    skills: ["Python", "Django", "Django REST Framework", "SQLite"],
  },
  {
    title: "Full-Stack To-Do",
    desc: "A task manager split into a Django REST API and a React frontend, with registration and JWT login.",
    details: ["Register, login and dashboard pages in React", "Django REST API protected with JWT", "Separate backend and frontend folders"],
    skills: ["Python", "Django", "Django REST Framework", "JWT", "SQLite", "React", "TypeScript", "Tailwind CSS", "React Router", "Axios", "Vite", "HTML", "CSS"],
  },
  {
    title: "E-Commerce Store",
    desc: "A Django shop with product pages, likes, a cart, order history and dashboards for customers and admins.",
    details: ["Product likes and a cart that works out totals", "Order history with an order status", "Customer and admin dashboards"],
    skills: ["Python", "Django", "SQLite", "HTML", "CSS"],
  },
  {
    title: "Django To-Do",
    desc: "My first project: a server-rendered task list with accounts and image uploads.",
    details: ["Add, view, edit and delete tasks", "Register and login pages", "Image uploads for tasks"],
    skills: ["Python", "Django", "SQLite", "HTML", "CSS"],
  },
  {
    title: "This Portfolio",
    desc: "The site you are reading, with animations, project search and a light and dark theme.",
    details: ["Project search and details popup", "Light and dark themes", "Animated particles and custom cursor"],
    skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "HTML", "CSS"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    skills: ["Python", "Django", "Django REST Framework", "JWT", "SQLite"],
  },
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS", "React Router", "Axios", "Framer Motion"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Vite", "VS Code"],
  },
];

export const technologyCount = skillGroups.flatMap((group) => group.skills).length;

// How confident I am with my main skills, out of 100.
export const proficiency = [
  { name: "React", category: "Frontend", level: 95 },
  { name: "TypeScript", category: "Frontend", level: 90 },
  { name: "Django", category: "Backend", level: 92 },
  { name: "Python", category: "Backend", level: 95 },
];

export type Experience = {
  type: "work" | "education";
  title: string;
  company: string;
  location: string;
  duration: string;
  description: string;
};

export const experiences: Experience[] = [
  {
    type: "education",
    title: "Digital Content & Broadcasting Engineering Student",
    company: "University of Dodoma",
    location: "Dodoma, Tanzania",
    duration: "2025 - Present",
    description:
      "Currently pursuing a degree in Digital Content & Broadcasting Engineering, gaining a strong foundation in multimedia technologies, content creation, and broadcasting principles.",
  },
  {
    type: "work",
    title: "Full-Stack Developer",
    company: "Tech Startup",
    location: "Dodoma, Tanzania",
    duration: "2025 - Present",
    description:
      "Currently in a learning phase, gaining hands-on experience in full-stack development by using modern web technologies to build scalable and user-friendly applications, while collaborating with cross-functional teams to deliver impactful software solutions.",
  },
];

// The category is worked out from the skills, so new projects sort themselves.
export const categories = ["All", "Full-Stack", "Django", "React"] as const;
export type Category = (typeof categories)[number];

export const categoryOf = ({ skills }: Project): Exclude<Category, "All"> => {
  if (skills.includes("Django")) return skills.includes("React") ? "Full-Stack" : "Django";
  return "React";
};

export const categoryColors: Record<Category, string> = {
  All: "#3B6790",
  "Full-Stack": "#FF6F00",
  Django: "#22A06B",
  React: "#4C8DFF",
};

export const slugOf = (project: Project) =>
  project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export const projectsLink = (skill: string) =>
  `/projects?q=${encodeURIComponent(skill)}`;

export const countProjects = (skill: string) =>
  projects.filter((project) => project.skills.includes(skill)).length;

export const projectCount = (count: number) =>
  `${count} ${count === 1 ? "project" : "projects"}`;

export const contact = {
  email: "martin249jesus@gmail.com",
  phone: "+255 659 853 584",
  whatsapp: "255659853584",
  location: "Dodoma, Tanzania",
};

// An exact skill name matches only that skill; anything else is a text search.
export const searchProjects = (query: string) => {
  const text = query.trim().toLowerCase();
  const isSkill = projects.some((project) =>
    project.skills.some((skill) => skill.toLowerCase() === text)
  );

  return projects.filter((project) => {
    const skills = project.skills.map((skill) => skill.toLowerCase());
    if (isSkill) return skills.includes(text);

    const content = [project.title, project.desc, ...skills].join(" ").toLowerCase();
    return text.split(/\s+/).every((word) => content.includes(word));
  });
};
