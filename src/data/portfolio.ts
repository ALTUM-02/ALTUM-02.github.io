export type Project = {
  title: string;
  desc: string;
  details: string[];
  skills: string[];
  link: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

const github = "https://github.com/ALTUM-02";

// `skills` lists what each repository's code really uses. The skill counts and
// the project search are both worked out from it, so this is the only list to edit.
export const projects: Project[] = [
  {
    title: "E-Learning Platform",
    desc: "Lessons that combine images, audio, video and PDF, with quizzes, saved results and feedback. A React dashboard talks to a Django API.",
    details: ["Lessons with an image, audio, video and PDF", "Multiple-choice quizzes with saved scores", "JWT sign-in and student feedback"],
    skills: ["Python", "Django", "Django REST Framework", "JWT", "SQLite", "React", "TypeScript", "Tailwind CSS", "React Router", "Axios", "Vite"],
    link: `${github}/on_market/tree/main/media/Projects/e_learning-project`,
  },
  {
    title: "On Market",
    desc: "An online marketplace backend with separate API apps for accounts, products, carts and orders.",
    details: ["API routes for sign-in, products, cart and orders", "Products with prices, stock and images", "Orders with a total and a status"],
    skills: ["Python", "Django", "Django REST Framework", "SQLite"],
    link: `${github}/on_market`,
  },
  {
    title: "Full-Stack To-Do",
    desc: "A task manager split into a Django REST API and a React frontend, with registration and JWT login.",
    details: ["Register, login and dashboard pages in React", "Django REST API protected with JWT", "Separate backend and frontend folders"],
    skills: ["Python", "Django", "Django REST Framework", "JWT", "SQLite", "React", "TypeScript", "Tailwind CSS", "React Router", "Axios", "Vite", "HTML", "CSS"],
    link: `${github}/django_to_do-project`,
  },
  {
    title: "E-Commerce Store",
    desc: "A Django shop with product pages, likes, a cart, order history and dashboards for customers and admins.",
    details: ["Product likes and a cart that works out totals", "Order history with an order status", "Customer and admin dashboards"],
    skills: ["Python", "Django", "SQLite", "HTML", "CSS"],
    link: `${github}/e_commerce`,
  },
  {
    title: "Django To-Do",
    desc: "My first project: a server-rendered task list with accounts and image uploads.",
    details: ["Add, view, edit and delete tasks", "Register and login pages", "Image uploads for tasks"],
    skills: ["Python", "Django", "SQLite", "HTML", "CSS"],
    link: `${github}/django_to_do`,
  },
  {
    title: "This Portfolio",
    desc: "The site you are reading, with animations, project search and a light and dark theme.",
    details: ["Project search and details popup", "Light and dark themes", "Animated particles and custom cursor"],
    skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "HTML", "CSS"],
    link: `${github}/ALTUM-02.github.io`,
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
