export interface Pain {
  n: string;
  pain: string;
  solution: string;
}

export interface Pillar {
  n: string;
  kicker: string;
  title: string;
  body: string;
  highlight?: boolean;
}

export type SkillCategory = "discovery" | "build" | "decide";

export interface Skill {
  id: string;
  cat: SkillCategory;
  n: string;
  title: string;
  pain: string;
  learn: string;
  tools: string;
  source: string;
}

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface Project {
  id: string;
  title: string;
  difficulty: Difficulty;
  frontText: string;
  tags: string[];
  logos: string[]; // logo slugs in /public/logos
  build: string[];
  deliverable: string;
}

export type ConceptAnim =
  | "reframe"
  | "setup"
  | "cluster"
  | "fork"
  | "handoff"
  | "prioritize"
  | "pick"
  | "criteria"
  | "build"
  | "checkpoint"
  | "polish"
  | "broadcast"
  | "baseline";

export interface AgendaItem {
  time: string;
  title: string;
  desc?: string;
  detail?: string[]; // expanded bullet points (e.g. the context-vault / VS Code + Copilot setup)
  anim?: ConceptAnim; // which concept animation plays in the detail frame
  end?: boolean;
}
