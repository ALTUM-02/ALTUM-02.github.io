# Martin George: portfolio

Personal portfolio built with React, TypeScript, Tailwind CSS, Framer Motion, React Router and Vite.

## Run it

```sh
npm install
npm run dev
```

## Update the content

Your profile, projects, skills, experience and contact details live in `src/data/portfolio.ts`. Social links are in `src/data/socials.ts` and skill icons in `src/data/techIcons.ts`. Skill counts and the project search are worked out from each project's `skills` list.

## Pages

Each page is a file in `src/pages`. If you add one, add its route in `src/App.tsx` and its name to `pageFiles` in `vite.config.ts`, so refreshing that page works on GitHub Pages.

## Publish

1. Run `npm run build`. The site is written to `docs/`.
2. Commit and push `docs/` to `main`.
3. Once only: on GitHub, open Settings > Pages and choose "Deploy from a branch", `main`, `/docs`.
