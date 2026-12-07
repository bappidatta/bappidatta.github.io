# Portfolio Project — Copilot Instructions

## Project Overview
Personal portfolio for Bappi Datta, positioned as an **AI Engineer** (Applied AI, Agentic Engineering, RAG) with a 14+ year enterprise software engineering foundation. Built with **Astro 5** (static output). Dark-only theme.

## Commands
- `npm run dev` — dev server
- `npm run build` — production build (verify with this after changes)
- `npm run preview` — preview built site

## Structure
- `src/config.ts` — **single source of truth**: brand, pillars, agentic workflow stages, tech groups, experience, education, awards, socials, analytics provider. Professional history mirrors `public/Bappi_Datta_Resume.pdf` — do not edit it without checking the PDF.
- `src/content.config.ts` — zod schemas for `projects`, `lab`, `blog`
- `src/content/projects/*.md` — case studies. Frontmatter: `title`, `description`, `tags`, `demoUrl`, `repoUrl`, `featured`, `order`, `date`, `pillar`, `kind`, `role`, `problem`, `outcome`, `architecture`, `diagram`, `needsReview`
- `src/content/lab/*.md` — AI Engineering Lab entries (`category`, `kind`, `date`, `link`, `repoUrl`, `tags`, `needsReview`)
- `src/content/blog/*.md` — posts (`title`, `description`, `tags`, `date`, `draft`)
- `src/layouts/BaseLayout.astro` — SEO meta, canonical, Open Graph, JSON-LD Person (+ optional `schema` prop), skip link, reveal observer, analytics hooks
- `src/components/` — Header, Footer, Section, ProjectCard, LabCard, Timeline, TechGroup, CaseStudyLayout, DiagramFigure, HeroNetwork, PillarDiagram, RagPipeline, AgenticWorkflow, ToolkitStack
- `src/pages/` — index, projects, projects/[...id], lab, resume, blog (+ [...id]), contact, 404, rss.xml.js
- `src/styles/global.css` — theming via CSS custom properties, vanilla CSS, no Tailwind

## Conventions
- **Dark only.** No light theme, no theme toggle. Use CSS variables (`var(--bg)`, `var(--accent)`, …), never hardcoded colors.
- Content: add markdown files to `src/content/` — schemas validate frontmatter automatically.
- Interactive pieces are small vanilla `<script>` blocks inside Astro components. No client framework, no animation libraries.
- Respect `prefers-reduced-motion` in anything that animates.
- Contact is mailto-only (no form backend). Analytics disabled by default; enable via `SITE.analytics.provider`.

## Content integrity rules
- Never invent technical details. Unverified claims stay as `> [NEEDS INPUT]` blockquotes in markdown, and the entry keeps `needsReview: true`.
- Keep the four categories distinct in copy: building AI applications · using agentic coding tools · designing Skills/Workflows/Powers · enterprise software engineering.
- AI coding tools (Kiro, Command Code, GitHub Copilot, Codex) are tools used — never presented as models built.
- No proficiency percentages, no invented metrics, no availability status.

## Verification
After edits, run `npm run build` — all pages, `sitemap-index.xml`, and `rss.xml` should generate with no errors.
