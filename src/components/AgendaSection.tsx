import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CalendarClock, Clock, BookOpen, ChevronRight } from "lucide-react";
import { agendaDay1, agendaDay2 } from "../data";
import { AgendaItem } from "../types";
import ConceptAnimation from "./ConceptAnimation";
import Reveal from "./Reveal";

/* CONCEPT ──moving beam──▶ REAL DELIVERABLES */
function ProgressionBeam() {
  return (
    <div className="flex items-center gap-3 max-w-2xl">
      <span className="font-mono text-[0.7rem] tracking-widest uppercase text-slate-400 shrink-0">Concept</span>
      <div className="relative flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <motion.div
          className="absolute top-0 h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          animate={{ left: ["-33%", "100%"] }}
          transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
        />
      </div>
      <span className="font-mono text-[0.7rem] tracking-widest uppercase text-cyan-300 shrink-0">Real Deliverables</span>
    </div>
  );
}

export default function AgendaSection() {
  const [day, setDay] = useState<"d1" | "d2">("d1");
  const [active, setActive] = useState(0);

  const all = day === "d1" ? agendaDay1 : agendaDay2;
  const items = useMemo(() => all.filter((i) => !i.end), [all]);
  const endItem = all.find((i) => i.end);
  const current: AgendaItem = items[active] ?? items[0];

  const switchDay = (d: "d1" | "d2") => {
    setDay(d);
    setActive(0);
  };

  return (
    <section
      id="agenda"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-[#090d16] border-b border-slate-900"
    >
      <div className="max-w-7xl flex flex-col space-y-8">
        <Reveal className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <CalendarClock className="w-4 h-4" />
            The Agenda
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            From Concept to Real Deliverables
          </h2>
          <ProgressionBeam />
          <p className="text-white text-lg md:text-xl font-display font-bold leading-snug pt-2">
            Two hands-on half-days, 9:30–13:30 — far more time building than watching slides.
          </p>
        </Reveal>

        {/* meta */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl font-mono text-sm">
          <div className="rounded-lg border border-slate-800 bg-[#0c101c] p-4 flex items-start gap-3">
            <Clock className="w-4 h-4 text-cyan-300 mt-0.5 shrink-0" />
            <div>
              <div className="text-[0.65rem] tracking-widest text-slate-500 uppercase">Duration</div>
              <div className="mt-1 text-slate-200">Two half-days · 9:30 – 13:30</div>
            </div>
          </div>
          <div className="rounded-lg border border-slate-800 bg-[#0c101c] p-4 flex items-start gap-3">
            <BookOpen className="w-4 h-4 text-cyan-300 mt-0.5 shrink-0" />
            <div>
              <div className="text-[0.65rem] tracking-widest text-slate-500 uppercase">Prerequisites</div>
              <div className="mt-1 text-slate-200">A product to work on. VS Code + Copilot access.</div>
            </div>
          </div>
        </div>

        {/* day tabs */}
        <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-900 max-w-md">
          {([["d1", "Day 1 · Learn & See"], ["d2", "Day 2 · Build Your Own"]] as const).map(([key, label]) => {
            const on = day === key;
            return (
              <button
                key={key}
                onClick={() => switchDay(key)}
                className={`py-2.5 rounded-lg font-mono text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center ${
                  on ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/25" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* contained: item list (left) + animated detail frame (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* list */}
          <div className="lg:col-span-5 bg-[#0c101c] border border-slate-800 rounded-2xl p-3">
            <div className="flex flex-col">
              {items.map((it, idx) => {
                const on = idx === active;
                return (
                  <button
                    key={`${day}-${it.time}-${it.title}`}
                    onClick={() => setActive(idx)}
                    className={`text-left flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                      on
                        ? "bg-cyan-500/10 border-cyan-500/40"
                        : "border-transparent hover:bg-slate-950/50 hover:border-slate-800"
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold whitespace-nowrap px-2 py-1 rounded border mt-0.5 ${
                        on ? "text-cyan-300 border-cyan-900/40 bg-cyan-950/20" : "text-slate-400 border-slate-800"
                      }`}
                    >
                      {it.time}
                    </span>
                    <span className={`font-sans text-sm font-semibold leading-snug ${on ? "text-white" : "text-slate-300"}`}>
                      {it.title}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 ml-auto shrink-0 mt-1 transition-all ${on ? "text-cyan-300 opacity-100" : "text-slate-600 opacity-0"}`}
                    />
                  </button>
                );
              })}
              {endItem && (
                <div className="flex items-center gap-3 px-3.5 pt-3 mt-1 border-t border-slate-900">
                  <span className="font-mono text-xs text-slate-500">{endItem.time}</span>
                  <span className="font-mono text-xs text-slate-500 uppercase tracking-wider">{endItem.title}</span>
                </div>
              )}
            </div>
          </div>

          {/* detail frame */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="bg-[#0c101c] border border-slate-800 rounded-2xl p-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${day}-${active}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                >
                  <ConceptAnimation type={current.anim ?? "reframe"} />

                  <div className="mt-6 flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-cyan-300 px-2 py-1 rounded border border-cyan-900/40 bg-cyan-950/20">
                      {current.time}
                    </span>
                    <span className="font-mono text-[0.6rem] tracking-widest text-slate-500 uppercase">
                      {day === "d1" ? "Day 1" : "Day 2"} · {active + 1}/{items.length}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white leading-snug">{current.title}</h3>
                  {current.desc && <p className="mt-2 text-slate-300 leading-relaxed">{current.desc}</p>}

                  {current.detail && (
                    <ul className="mt-4 space-y-2 border-t border-slate-800 pt-4">
                      {current.detail.map((d, i) => (
                        <li key={i} className="flex gap-2.5 text-sm text-slate-300 leading-relaxed">
                          <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
