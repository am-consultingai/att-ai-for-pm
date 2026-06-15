import React, { useState } from "react";
import { Sparkles, Plus } from "lucide-react";
import { skills, skillCategories } from "../data";
import Reveal from "./Reveal";

export default function SkillsSection() {
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => setOpen((p) => ({ ...p, [id]: !p[id] }));
  const visible = skills.filter((s) => cat === "all" || s.cat === cat);

  return (
    <section
      id="skills"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-[#090d16] border-b border-slate-900"
    >
      <div className="max-w-7xl flex flex-col space-y-9">
        <Reveal className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <Sparkles className="w-4 h-4" />
            What You'll Master
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            What Exactly Will You Learn to Do?
          </h2>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Each skill pairs a pain → a method → what you'll be able to do. Click any card to open.
          </p>
        </Reveal>

        {/* filter chips */}
        <div className="flex flex-wrap gap-2">
          {skillCategories.map((c) => {
            const on = cat === c.key;
            return (
              <button
                key={c.key}
                onClick={() => setCat(c.key)}
                className={`text-sm font-mono px-4 py-2 rounded-full border transition-all cursor-pointer ${
                  on
                    ? "bg-cyan-500/15 text-cyan-200 border-cyan-400/70 font-semibold"
                    : "bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* skill cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visible.map((s) => {
            const isOpen = !!open[s.id];
            return (
              <div
                key={s.id}
                className={`rounded-2xl border bg-[#0c101c] transition-all ${
                  isOpen
                    ? "border-cyan-500/60 shadow-[0_0_18px_rgba(6,182,212,0.12)]"
                    : "border-slate-800 hover:border-slate-600"
                }`}
              >
                <button
                  onClick={() => toggle(s.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-6 flex items-start justify-between gap-4 cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-display text-2xl font-bold text-slate-700">{s.n}</span>
                      <h3 className="font-display text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {s.title}
                      </h3>
                    </div>
                    <p className="mt-2 font-mono text-[0.65rem] tracking-wider uppercase text-rose-400/80">
                      Unblocks · {s.pain}
                    </p>
                  </div>
                  <Plus
                    className={`w-5 h-5 text-cyan-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-5 border-t border-slate-800 space-y-5">
                      <p className="text-sm text-slate-300 leading-relaxed">{s.learn}</p>
                      <div className="grid sm:grid-cols-2 gap-3 font-mono text-[0.7rem]">
                        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                          <span className="text-slate-500 block">TOOLS</span>
                          <span className="text-cyan-300">{s.tools}</span>
                        </div>
                        <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
                          <span className="text-slate-500 block">SOURCE</span>
                          <span className="text-slate-300">{s.source}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
