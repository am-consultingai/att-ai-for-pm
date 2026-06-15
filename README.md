# AI for Product Managers — Workshop Site

A Vite + React landing page for AM Consulting's "AI for Product Managers" workshop. Built as a companion to the "AI for Architects" site, reusing its design system and shared components (co-branded top banner, about-the-author).

## Run it

```bash
npm install        # deps are vendored; only needed on a fresh clone
npm run dev        # http://localhost:3000
npm run build      # production build → dist/
npm run lint       # tsc --noEmit (clean)
```

## Stack (matches the Architects reference)

Vite 6 · React 19 · TypeScript · Tailwind 4 (`@tailwindcss/vite`) · Framer Motion (`motion`) · `lucide-react`.
Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (labels). Dark navy theme, cyan accents.

## Sections (`src/components`, composed in `App.tsx`)

1. **HeroSection** — brand + "Become the product manager AI was built for" + "you'll learn to" checklist
2. **PainsSection** (`#challenges`) — the 6 agreed pains paired with solutions (incl. standardization & sharing)
3. **PillarsSection** (`#pillars`) — The Three Pillars of the Workshop (Learn → See → Build)
4. **SkillsSection** (`#skills`) — filterable, expandable skill cards (pain → method → tools → source)
5. **ProjectsSection** (`#projects`) — 3 buildable projects on the **Microsoft + GitHub Copilot + VS Code** stack, with an animated **tool-logo carousel**
6. **WalkawaySection** (`#walkaway`) — dual payoff: For You / For the Team
7. **AgendaSection** (`#agenda`) — two half-days, 9:30–13:30; Day 1's "Set Up Your AI Workspace — VS Code + GitHub Copilot" is expanded with setup detail
8. **AboutSection** (`#author`) — reused verbatim from the reference (Avishay Meron)

`TopBanner` and `AboutSection` are reused from the Architects project; nav anchors updated for PM sections.

## The three projects

- **Voice-of-Customer Synthesizer** (Intermediate) — feedback → ranked opportunities; Copilot, VS Code, Excel, SharePoint, Power Automate, Claude
- **Parallel Prototype Lab** (Intermediate) — three vibe-coded variants; Copilot, VS Code, GitHub, TypeScript, React, Azure
- **Spec-to-Backlog Autopilot** (Advanced) — PRD → spec → Azure DevOps backlog + grooming agent; Copilot, VS Code, GitHub, Azure DevOps, Power Automate, Claude

## Assets

- `public/img/` — `am-logo.png`, `att.png`, `avishay.png` (from the reference)
- `public/logos/` — 21 tool SVGs (Simple Icons, monochrome) rendered light-tinted via CSS for visibility on dark

## TODO before going live

- Confirm the exact AT&T-approved tool list (drives the carousel + project logos)
- Wire real CTA links (LinkedIn / contact) — currently inherited from the reference
- Set `vite.config.ts` `base` + add a `public/CNAME` if deploying to a custom domain
