# Meng-Zhe Yu · Portfolio

Personal portfolio of Meng-Zhe Yu, an AI/ML engineer with a physics background.

**Live site:** https://rstdfisg.vercel.app

## Highlights

- **Project write-ups in Markdown** with LaTeX math (KaTeX) and syntax-highlighted code
- **Light / dark theme** that follows the OS setting and remembers your choice
- **Responsive layout** with a collapsible side menu on small screens
- **Demo slots**: project pages can embed live React components (e.g. interactive simulations) inside the Markdown

## Projects featured

| Project | Stack | Source |
|---|---|---|
| Vortex Formation in Rotating Bose-Einstein Condensates | Python, CuPy, MLX, spectral methods | [bec-vortex-lattice](https://github.com/rstdfisg/bec-vortex-lattice) |
| Soft-Body Physics Simulation | C++, SFML, Verlet integration | [soft-body](https://github.com/rstdfisg/soft-body) |

## Tech stack

React 19 · React Router 7 · Vite · Tailwind CSS 4 · react-markdown · remark-math / rehype-katex · Deployed on Vercel

## Development

```bash
npm install
npm run dev       # dev server with HMR
npm run build     # production build to dist/
npm run preview   # serve the production build
npm run lint
```

## Adding a project

1. Write the content in `src/content/<name>.md`.
2. Create `src/pages/<Name>.jsx` that imports the Markdown with `?raw` and renders `<MarkdownReader>`.
3. Add a lazy-loaded route in `src/App.jsx`.
4. Add a `ProjectCard` (with `tags`) in `src/components/Content.jsx`.

To place a React component inside the Markdown, add a slot block where it should appear:

````md
```slot
demo
```
````

and pass it from the page: `<MarkdownReader content={md} slots={{ demo: <MyDemo /> }} />`. `DemoSlot` provides a 16:9 "coming soon" placeholder until the real component is ready.

## License

Copyright (c) Meng-Zhe Yu. All rights reserved. This repository is public for viewing only; see [LICENSE](LICENSE). Please do not reuse the code, text, or images without permission.
