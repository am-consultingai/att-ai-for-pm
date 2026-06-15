import React from "react";
import { Trophy, Check } from "lucide-react";
import Reveal from "./Reveal";

const FOR_YOU = [
  "A decision loop that runs at AI speed — signal in, priorities out",
  "Your own context vault and core AI-PM skill set in VS Code",
  "A real deliverable you built and can use on Monday",
];

const FOR_TEAM = [
  'One "best setup" baseline every PM works from',
  "A framework to package and share agents and prompts",
  "A common language across divisions and domains",
];

function Card({ tag, title, items }: { tag: string; title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-[#0c101c] p-8 hover:border-slate-600 transition-colors">
      <div className="font-mono text-[0.65rem] tracking-widest uppercase text-cyan-400">{tag}</div>
      <h3 className="mt-2 font-display text-2xl font-bold text-cyan-300">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-sm text-slate-200">
            <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function WalkawaySection() {
  return (
    <section
      id="walkaway"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 border-b border-slate-900"
    >
      <div className="max-w-7xl flex flex-col space-y-10">
        <Reveal className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <Trophy className="w-4 h-4" />
            The Payoff
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What Will You Walk Away With?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            A win for you — and a win for the whole team.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal delay={0.05}>
            <Card tag="For You" title="A faster way to work" items={FOR_YOU} />
          </Reveal>
          <Reveal delay={0.15}>
            <Card tag="For the Team" title="A shared standard" items={FOR_TEAM} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
