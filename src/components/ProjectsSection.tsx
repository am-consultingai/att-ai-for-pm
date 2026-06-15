import React, { useState } from "react";
import { Hammer, ChevronDown, Wrench, PackageCheck } from "lucide-react";
import { projects, projectToolLogos } from "../data";
import Reveal from "./Reveal";

const BASE = import.meta.env.BASE_URL;
// Monochrome Simple-Icons → render tinted light so brand-dark marks stay visible on dark bg.
const LOGO_TINT: React.CSSProperties = { filter: "brightness(0) invert(0.82)" };

function difficultyClasses(d: string) {
  if (d === "Intermediate") return "bg-emerald-950/30 text-emerald-400 border-emerald-900/40";
  if (d === "Advanced") return "bg-rose-950/30 text-rose-400 border-rose-900/40";
  return "bg-cyan-950/30 text-cyan-400 border-cyan-900/40";
}

export default function ProjectsSection() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setOpen((p) => ({ ...p, [id]: !p[id] }));

  return (
    <section
      id="projects"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-slate-950/40 border-b border-slate-900"
    >
      <div className="max-w-7xl flex flex-col space-y-10">
        <Reveal className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-sm uppercase tracking-widest font-semibold">
            <Hammer className="w-4 h-4" />
            Build It Yourself
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Which Project Will You Build — and With Which Tools?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            Pick one of three. Each ends in a real deliverable you'll use on Monday.
          </p>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            Every project runs on your existing stack — GitHub Copilot in VS Code, plus the Microsoft
            tools you already work in. No new platforms to learn.
          </p>
        </Reveal>

        {/* Tool-logo carousel */}
        <div className="relative overflow-hidden pause-on-hover [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
          <div className="flex w-max items-center gap-12 animate-marquee py-2">
            {[...projectToolLogos, ...projectToolLogos].map(([slug, name], i) => (
              <div key={`${slug}-${i}`} className="flex items-center gap-2.5 shrink-0">
                <img
                  src={`${BASE}logos/${slug}.svg`}
                  alt={`${name} logo`}
                  className="h-6 w-6 object-contain opacity-90"
                  style={LOGO_TINT}
                />
                <span className="text-sm font-mono text-slate-300 whitespace-nowrap">{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {projects.map((proj) => {
            const isOpen = !!open[proj.id];
            return (
              <div
                key={proj.id}
                className={`border rounded-2xl bg-[#0c101c] shadow-xl transition-all ${
                  isOpen
                    ? "border-cyan-500/60 shadow-[0_0_18px_rgba(6,182,212,0.12)]"
                    : "border-slate-800 hover:border-slate-600"
                }`}
              >
                <div className="p-6">
                  {/* tool logos + difficulty */}
                  <div className="flex justify-between items-start">
                    <div className="flex items-center -space-x-1.5">
                      {proj.logos.slice(0, 6).map((slug) => (
                        <div
                          key={slug}
                          className="flex items-center justify-center h-9 w-9 rounded-lg bg-white/5 border border-slate-800 p-1.5"
                          title={slug}
                        >
                          <img
                            src={`${BASE}logos/${slug}.svg`}
                            alt={slug}
                            className="h-full w-full object-contain"
                            style={LOGO_TINT}
                          />
                        </div>
                      ))}
                    </div>
                    <span
                      className={`text-[12px] font-mono px-2 py-0.5 rounded-full uppercase border font-semibold ${difficultyClasses(
                        proj.difficulty
                      )}`}
                    >
                      {proj.difficulty}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mt-5">{proj.title}</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mt-3">{proj.frontText}</p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[12px] font-mono text-cyan-400 bg-cyan-950/20 py-0.5 px-2 rounded-full border border-cyan-950/40"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => toggle(proj.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between text-[12px] font-mono text-slate-300 border-t border-slate-900 pt-3 mt-5 cursor-pointer hover:text-cyan-300 transition-colors"
                  >
                    <span className="font-semibold">
                      {isOpen ? "Hide build plan" : "See what you'll build"}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-cyan-300 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-5 border-t border-cyan-950/60 space-y-4">
                      <h4 className="font-mono text-sm font-extrabold text-white flex items-center gap-1.5">
                        <Wrench className="w-4 h-4 text-cyan-300" />
                        What you'll build
                      </h4>
                      <ol className="space-y-2">
                        {proj.build.map((step, i) => (
                          <li key={i} className="flex gap-2.5 text-[13px] text-slate-300 leading-relaxed">
                            <span className="font-mono text-cyan-400 shrink-0">{i + 1}.</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                      <div className="flex items-start gap-2 bg-cyan-950/15 border border-cyan-900/30 p-3 rounded-lg">
                        <PackageCheck className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                        <div>
                          <span className="block text-[11px] font-mono uppercase tracking-widest text-cyan-400 font-bold">
                            Deliverable
                          </span>
                          <span className="text-[13px] text-slate-200">{proj.deliverable}</span>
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
