# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server with HMR
npm run build     # Production build
npm run preview   # Preview production build
npm run lint      # ESLint
npm run format    # Prettier
```

## Architecture

Personal portfolio SPA built with React 19 + React Router 7 + Vite + Tailwind CSS 4.

**Routing** (`src/App.jsx`): Three routes — `/` (home), `/projects/project1`, `/projects/project2`, `/projects/project3`. Project pages are lazy-loaded. `App.jsx` also owns sticky header logic, back-to-top button, and scroll reset on navigation.

**Home page** (`src/components/Content.jsx`): Composed of a hero section (with `react-type-animation`), Timeline (experience), ProjectCard grid, and LogoBoard (skills).

**Project pages** (`src/pages/`): Each page imports a raw markdown string from `src/content/` and passes it to `MarkdownReader`.

**MarkdownReader** (`src/components/MarkdownReader.jsx`): Central content renderer. Handles:
- All markdown-to-HTML via `react-markdown` with custom styled components for every element
- LaTeX math via `remark-math` + `rehype-katex` (inline `$...$`, block `$$...$$`)
- Syntax-highlighted code blocks via `react-syntax-highlighter` (Prism)
- Theme-aware rendering — watches `document.documentElement` class changes via `MutationObserver`

**Theme** (`src/ThemeContext.jsx` + `src/ThemeProvider.jsx`): React Context toggles a `dark` class on the document root. Consume via `useTheme()`.

**Styling**: Tailwind CSS 4 with semantic color tokens like `primary-text`, `main-text`, etc. defined in `src/index.css`.

**Assets**: Images stored in `src/assets/` as `.webp` files, loaded via `src/utils/imageLoader.js`. Markdown content lives in `src/content/`.

## Adding a New Project

1. Add markdown content to `src/content/`
2. Create a page in `src/pages/` that imports the markdown and renders `<MarkdownReader>`
3. Add a lazy-loaded route in `src/App.jsx`
4. Add a `ProjectCard` entry in `src/components/Content.jsx`
