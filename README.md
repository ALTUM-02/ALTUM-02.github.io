# Martin George: portfolio

Personal portfolio built with React, TypeScript, Tailwind CSS, Framer Motion and Vite.

## Run it

```sh
npm install
npm run dev
```

## Update the content

Projects, skills and contact details live in `src/data/portfolio.ts`. Skill counts and the project search are worked out from each project's `skills` list.

## Publish

1. Run `npm run build`. The site is written to `docs/`.
2. Commit and push `docs/` to `main`.
3. Once only: on GitHub, open Settings > Pages and choose "Deploy from a branch", `main`, `/docs`.
