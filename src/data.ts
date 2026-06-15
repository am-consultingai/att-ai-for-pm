import { Pain, Pillar, Skill, Project, AgendaItem } from "./types";

// ── Hero checklist ────────────────────────────────────────────────
export const heroChecklist: string[] = [
  "Ship faster — from idea to working prototype in hours",
  "Automate your repetitive daily work with AI agents",
  "Manage a tight token budget — and never stall mid-month",
  "Turn scattered feedback into priorities in minutes",
  "Test five ideas in parallel, not one at a time",
  "Build and share your own AI agents across the team",
];

// ── §2 Challenges: pain → solution ────────────────────────────────
export const pains: Pain[] = [
  { n: "01", pain: "Engineering ships in hours — product work can't keep pace.", solution: "Decide and deliver at AI speed, too." },
  { n: "02", pain: "Can't digest feedback fast enough to mature ideas.", solution: "Turn scattered signal into ranked opportunities in minutes." },
  { n: "03", pain: "You can only test one idea at a time.", solution: "Run three to five bets in parallel; let evidence pick the winner." },
  { n: "04", pain: "Specs, prioritization, and backlog are all done by hand.", solution: "AI-drafted specs and auto-groomed, defensible backlogs." },
  { n: "05", pain: "No standard setup — everyone improvises, and tools outpace you.", solution: 'A shared "best setup" baseline every PM leaves with.' },
  { n: "06", pain: "No way to share what works — good prompts and agents stay siloed.", solution: "A framework to package and share agents across the team." },
];

// ── §3 Three pillars ──────────────────────────────────────────────
export const pillars: Pillar[] = [
  {
    n: "01",
    kicker: "Pillar One",
    title: "Learn the Skills",
    body: "The AI-PM skill system — the concrete techniques that let you decide and deliver at AI speed, plus the vocabulary to work with AI as a partner.",
  },
  {
    n: "02",
    kicker: "Pillar Two",
    title: "See Them Work",
    body: "We rebuild real PM workflows live, on screen — every technique shown doing a real job, not described on a slide.",
  },
  {
    n: "03",
    kicker: "Pillar Three",
    title: "Build Your Own",
    body: "Bring a real problem you own. Apply the skills end-to-end and walk out with a deliverable you'll actually use on Monday.",
    highlight: true,
  },
];

// ── §4 Skills ─────────────────────────────────────────────────────
export const skills: Skill[] = [
  {
    id: "context", cat: "discovery", n: "00", title: "Context Engineering", pain: "Mediocre, repetitive prompting",
    learn: 'Build a persistent "context vault" — roadmap, PRDs, voice, metrics and your prioritization framework — wired into VS Code and GitHub Copilot via custom instructions, so every AI interaction is high-quality by default.',
    tools: "VS Code · GitHub Copilot · Copilot instructions", source: "Anthropic — Effective Context Engineering",
  },
  {
    id: "signal", cat: "discovery", n: "01", title: "Signal Synthesis", pain: "Can't mature ideas fast enough",
    learn: "Turn raw feedback — transcripts, tickets, reviews — into clustered themes, jobs-to-be-done, and a ranked opportunity list. The rule that makes it trustworthy: always make the model show the verbatim quotes underneath.",
    tools: "Copilot Chat · Claude · Excel · SharePoint", source: "Sachin Rekhi · Teresa Torres",
  },
  {
    id: "prototype", cat: "build", n: "02", title: "Parallel Prototyping", pain: "One idea at a time",
    learn: 'Build one baseline of the current experience in VS Code with Copilot, fork it 3–5×, and test multiple hypotheses at once — "test five hypotheses in an afternoon instead of one across a sprint."',
    tools: "GitHub Copilot · VS Code · Azure", source: "Colin Matthews — Lenny's Newsletter",
  },
  {
    id: "engineering", cat: "build", n: "03", title: "Working With Engineering", pain: "Feasibility debates, slow handoff",
    learn: "Get fast feasibility/effort reads and multi-version test builds from engineering inside discovery — rather than learning architecture yourself. Ask R&D to build thin variants behind a flag and let usage data decide.",
    tools: "The product trio · feature flags", source: "Marty Cagan / SVPG · Teresa Torres",
  },
  {
    id: "spec", cat: "decide", n: "04", title: "Spec-Driven Handoff", pain: "Slow specs & rework",
    learn: "Turn rough intent into a structured PRD, then a spec an agent can execute (specify → plan → tasks). You own the what/why; the agent owns the how; review shrinks to focused diffs instead of 1000-line dumps.",
    tools: "GitHub Spec Kit · Copilot · Azure DevOps", source: "GitHub · Anthropic PM plugin",
  },
  {
    id: "prioritize", cat: "decide", n: "05", title: "AI Prioritization", pain: "Backlog can't keep pace",
    learn: "Auto-score and groom a defensible backlog: have the model interrogate you for Reach/Impact/Confidence/Effort, then generate personas → user stories → Gherkin acceptance criteria → an INVEST critique.",
    tools: "Copilot · Azure DevOps · Power BI", source: "Aakash Gupta · Mike Cohn",
  },
];

export const skillCategories: { key: string; label: string }[] = [
  { key: "all", label: "All" },
  { key: "discovery", label: "Discovery & Signal" },
  { key: "build", label: "Prototyping & Build" },
  { key: "decide", label: "Decide & Prioritize" },
];

// ── §5 Projects (Microsoft + GitHub Copilot + VS Code stack) ──────
export const projects: Project[] = [
  {
    id: "voc-synthesizer",
    title: "Voice-of-Customer Synthesizer",
    difficulty: "Intermediate",
    frontText: "Pipe Teams threads, support tickets and Excel exports into an AI workflow that returns a ranked opportunity list — every theme backed by verbatim quotes.",
    tags: ["Signal Synthesis", "Power Automate", "Reusable"],
    logos: ["githubcopilot", "visualstudiocode", "microsoftexcel", "microsoftsharepoint", "powerautomate", "claude"],
    build: [
      "Set up a VS Code workspace with Copilot and your context files",
      "Ingest a real feedback export from Excel / SharePoint",
      "Cluster → jobs-to-be-done → ranked opportunities, with verbatim quotes",
      "Schedule it to re-run weekly with Power Automate",
    ],
    deliverable: "A ranked opportunity report + a reusable, shareable synthesis agent.",
  },
  {
    id: "parallel-prototype",
    title: "Parallel Prototype Lab",
    difficulty: "Intermediate",
    frontText: "Take one real feature idea and vibe-code three working variants with GitHub Copilot — then put them side by side and let evidence choose.",
    tags: ["Parallel Prototyping", "Copilot", "Decision Memo"],
    logos: ["githubcopilot", "visualstudiocode", "github", "typescript", "react", "microsoftazure"],
    build: [
      "Scaffold a baseline app in VS Code with GitHub Copilot",
      "Fork it into three variants that differ only on the open question",
      "Deploy behind a flag to Azure / share preview links",
      "Capture signal and write a one-page recommendation",
    ],
    deliverable: "Three working prototypes + a reasoned, defensible recommendation.",
  },
  {
    id: "spec-autopilot",
    title: "Spec-to-Backlog Autopilot",
    difficulty: "Advanced",
    frontText: "Turn rough intent into a PRD, then an executable spec, then a populated, groomed backlog in Azure DevOps — with an agent that keeps it current.",
    tags: ["Spec-Driven", "Azure DevOps", "Autonomous"],
    logos: ["githubcopilot", "visualstudiocode", "github", "azuredevops", "powerautomate", "claude"],
    build: [
      "Draft a PRD from rough intent with Copilot Chat",
      "Convert it to an executable spec (specify → plan → tasks)",
      "Generate backlog items and push them to Azure DevOps",
      "Stand up an agent that re-grooms the backlog weekly",
    ],
    deliverable: "A PRD + spec + populated Azure DevOps backlog + a grooming agent.",
  },
];

// Tool-logo carousel for the projects section (slug, display name)
export const projectToolLogos: [string, string][] = [
  ["githubcopilot", "GitHub Copilot"],
  ["visualstudiocode", "VS Code"],
  ["github", "GitHub"],
  ["azuredevops", "Azure DevOps"],
  ["microsoftazure", "Azure"],
  ["microsoftexcel", "Excel"],
  ["microsoftsharepoint", "SharePoint"],
  ["powerautomate", "Power Automate"],
  ["powerbi", "Power BI"],
  ["microsoftteams", "Teams"],
  ["claude", "Claude"],
  ["openai", "OpenAI"],
  ["typescript", "TypeScript"],
  ["react", "React"],
  ["figma", "Figma"],
];

// ── §7 Agenda ─────────────────────────────────────────────────────
export const agendaDay1: AgendaItem[] = [
  { time: "9:30", title: "Kickoff & The Reframe", anim: "reframe", desc: "Where AI changes product work — building gets cheap, so deciding becomes the job." },
  {
    time: "9:45",
    title: "Set Up Your AI Workspace — VS Code + GitHub Copilot",
    anim: "setup",
    desc: "Align everyone on one shared setup before we build anything. This is the foundation under every other skill.",
    detail: [
      "Install and sign in to GitHub Copilot inside VS Code; tour Copilot Chat and agent mode",
      "Build your context vault — roadmap, PRDs, personas, voice, metrics and your prioritization framework",
      "Wire it into Copilot with repo-level custom instructions (.github/copilot-instructions.md)",
      "Connect the tools you actually use via MCP (SharePoint, Azure DevOps, Excel)",
      "Set up token-saving habits so you never stall mid-month",
    ],
  },
  { time: "10:30", title: "Signal → Opportunity (live teardown)", anim: "cluster", desc: "A feedback dump becomes clustered, ranked opportunities — with verbatim evidence." },
  { time: "11:15", title: "Parallel Prototyping", anim: "fork", desc: "One baseline forks into several variants in Copilot; the class votes which to test." },
  { time: "12:00", title: "Working With Engineering", anim: "handoff", desc: "Multi-version test requests go to engineering; feasibility stays with them." },
  { time: "12:30", title: "Spec & Prioritize with AI", anim: "prioritize", desc: "AI PRD → spec handoff, and RICE-by-interrogation to rank the backlog." },
  { time: "13:15", title: "Wrap & Pick Your Project", anim: "pick", desc: "Choose the real problem you'll build on tomorrow." },
  { time: "13:30", title: "End of Day 1", end: true },
];

export const agendaDay2: AgendaItem[] = [
  { time: "9:30", title: "Setup & Success Criteria", anim: "criteria", desc: "Restate your chosen project and what “done” looks like." },
  { time: "9:50", title: "Build Time", anim: "build", desc: "Apply the skills end-to-end in VS Code. Facilitators float between teams." },
  { time: "11:15", title: "Checkpoint & Unblock", anim: "checkpoint", desc: "Share progress, clear blockers, adjust scope." },
  { time: "12:00", title: "Polish & Prep Demo", anim: "polish", desc: "Tighten the deliverable into a five-minute demo." },
  { time: "12:30", title: "Demos & Share-Out", anim: "broadcast", desc: "Each team demos; agents and skills go to the shared library." },
  { time: "13:15", title: "The Standard Setup & Next Steps", anim: "baseline", desc: "The baseline everyone leaves with — and how to stay current." },
  { time: "13:30", title: "End of Day 2", end: true },
];
