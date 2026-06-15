import React from "react";
import { motion } from "motion/react";
import { ConceptAnim } from "../types";

const LOOP = { repeat: Infinity, ease: "easeInOut" as const };

/* 1 — Reframe: building shrinks, deciding grows (the workshop's core thesis) */
function Reframe() {
  return (
    <div className="w-full max-w-xs space-y-5">
      <div>
        <div className="flex justify-between text-[10px] font-mono mb-1.5">
          <span className="text-slate-400">BUILD</span>
          <span className="text-slate-500">cheap now</span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-slate-500"
            animate={{ width: ["85%", "22%", "22%", "85%"] }}
            transition={{ ...LOOP, duration: 5, times: [0, 0.35, 0.7, 1] }}
          />
        </div>
      </div>
      <div>
        <div className="flex justify-between text-[10px] font-mono mb-1.5">
          <span className="text-cyan-300">DECIDE</span>
          <span className="text-cyan-500/70">the new work</span>
        </div>
        <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-cyan-300"
            animate={{ width: ["22%", "85%", "85%", "22%"] }}
            transition={{ ...LOOP, duration: 5, times: [0, 0.35, 0.7, 1] }}
          />
        </div>
      </div>
    </div>
  );
}

/* 2 — Setup: VS Code + Copilot window, context chips stream in, Copilot spark pulses */
function Setup() {
  const chips = ["roadmap", "PRDs", "voice", "metrics", "personas"];
  return (
    <div className="w-full max-w-sm rounded-lg border border-slate-700 bg-slate-950 overflow-hidden">
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-slate-800">
        <span className="w-2 h-2 rounded-full bg-rose-500/70" />
        <span className="w-2 h-2 rounded-full bg-amber-500/70" />
        <span className="w-2 h-2 rounded-full bg-emerald-500/70" />
        <span className="ml-2 text-[10px] font-mono text-slate-500">VS Code · Copilot</span>
        <motion.span
          className="ml-auto text-cyan-300 text-sm"
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.9, 1.15, 0.9] }}
          transition={{ ...LOOP, duration: 1.6 }}
        >
          ✦
        </motion.span>
      </div>
      <div className="p-3 flex flex-wrap gap-1.5 min-h-[78px] content-start">
        {chips.map((c, i) => (
          <motion.span
            key={c}
            className="text-[10px] font-mono px-2 py-1 rounded border border-cyan-900/50 bg-cyan-950/30 text-cyan-300"
            animate={{ opacity: [0, 1, 1, 0], x: [-18, 0, 0, -18] }}
            transition={{ ...LOOP, duration: 5, delay: i * 0.5, times: [0, 0.15, 0.85, 1] }}
          >
            {c}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

/* 3 — Cluster: scattered signal resolves into ranked opportunity bars */
function Cluster() {
  const bars = [
    { h: "85%", d: 0 },
    { h: "62%", d: 0.15 },
    { h: "44%", d: 0.3 },
    { h: "30%", d: 0.45 },
  ];
  const dots = [...Array(10)];
  return (
    <div className="w-full max-w-xs">
      <div className="relative h-12 mb-2">
        {dots.map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400/70"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 100}%` }}
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.6, 1, 0.6] }}
            transition={{ ...LOOP, duration: 2.4, delay: i * 0.12 }}
          />
        ))}
      </div>
      <div className="flex items-end gap-2 h-20">
        {bars.map((b, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-cyan-600 to-cyan-300"
            initial={{ height: "10%" }}
            animate={{ height: ["10%", b.h, b.h, "10%"] }}
            transition={{ ...LOOP, duration: 4.5, delay: b.d, times: [0, 0.3, 0.8, 1] }}
          />
        ))}
      </div>
      <div className="mt-1.5 text-[9px] font-mono text-slate-500 tracking-wider">RANKED OPPORTUNITIES</div>
    </div>
  );
}

/* 4 — Fork: one baseline branches into three variants, a beam travels each branch */
function Fork() {
  const ys = [16, 50, 84];
  return (
    <div className="relative w-full max-w-sm h-32">
      <svg viewBox="0 0 200 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        {ys.map((y, i) => (
          <g key={i}>
            <path d={`M40 50 C 90 50, 110 ${y}, 160 ${y}`} fill="none" stroke="#1e293b" strokeWidth="1.5" />
            <motion.path
              d={`M40 50 C 90 50, 110 ${y}, 160 ${y}`}
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.5"
              strokeDasharray="14 120"
              animate={{ strokeDashoffset: [134, 0] }}
              transition={{ ...LOOP, duration: 2.2, delay: i * 0.25 }}
            />
          </g>
        ))}
      </svg>
      <div className="absolute left-0 top-1/2 -translate-y-1/2 px-2 py-1 rounded border border-slate-600 bg-slate-900 text-[10px] font-mono text-slate-200">
        baseline
      </div>
      {ys.map((y, i) => (
        <div
          key={i}
          className="absolute right-0 -translate-y-1/2 px-2 py-1 rounded border border-cyan-700/60 bg-cyan-950/30 text-[10px] font-mono text-cyan-300"
          style={{ top: `${y}%` }}
        >
          {String.fromCharCode(65 + i)}
        </div>
      ))}
    </div>
  );
}

/* 5 — Handoff: PM hands a spec to ENG; ENG returns variants; a feature flag flips on */
function Handoff() {
  return (
    <div className="w-full max-w-sm">
      <div className="relative flex items-center justify-between mb-5">
        <div className="px-3 py-2 rounded-lg border border-slate-600 bg-slate-900 text-[11px] font-mono text-slate-200">PM</div>
        <div className="absolute left-14 right-14 top-1/2 h-px bg-slate-700" />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-cyan-500 text-slate-950 text-[8px] font-mono font-bold"
          animate={{ left: ["18%", "74%"], opacity: [0, 1, 1, 0] }}
          transition={{ ...LOOP, duration: 2.6, times: [0, 0.15, 0.85, 1] }}
        >
          spec
        </motion.div>
        <div className="px-3 py-2 rounded-lg border border-cyan-700/60 bg-cyan-950/30 text-[11px] font-mono text-cyan-300">ENG</div>
      </div>
      <div className="flex items-center gap-2">
        {["A", "B", "C"].map((v, i) => (
          <motion.span
            key={v}
            className="flex-1 text-center text-[10px] font-mono py-1 rounded border border-slate-700 bg-slate-950 text-slate-300"
            animate={{ opacity: [0.25, 1, 0.25], borderColor: ["#334155", "#0e7490", "#334155"] }}
            transition={{ ...LOOP, duration: 2.6, delay: 1.2 + i * 0.2 }}
          >
            variant {v}
          </motion.span>
        ))}
        <motion.span
          className="text-[9px] font-mono px-2 py-1 rounded-full border"
          animate={{
            color: ["#64748b", "#34d399", "#64748b"],
            borderColor: ["#334155", "#065f46", "#334155"],
          }}
          transition={{ ...LOOP, duration: 2.6, delay: 1.6 }}
        >
          flag ▸ on
        </motion.span>
      </div>
    </div>
  );
}

/* 6 — Prioritize: backlog rows re-sort into ranked order by score */
function Prioritize() {
  // each row animates its vertical slot to demonstrate re-ranking
  const rows = [
    { label: "feature A", color: "from-cyan-600 to-cyan-300", w: "55%", y: [0, 60, 0], score: ["41", "41", "41"] },
    { label: "feature B", color: "from-cyan-500 to-cyan-200", w: "82%", y: [30, 0, 30], score: ["88", "88", "88"] },
    { label: "feature C", color: "from-slate-500 to-slate-300", w: "40%", y: [60, 30, 60], score: ["27", "27", "27"] },
  ];
  return (
    <div className="w-full max-w-sm">
      <div className="relative h-[96px]">
        {rows.map((r, i) => (
          <motion.div
            key={i}
            className="absolute left-0 right-0 flex items-center gap-2"
            animate={{ y: r.y }}
            transition={{ ...LOOP, duration: 4, times: [0, 0.5, 1] }}
            style={{ height: 28 }}
          >
            <span className="text-[9px] font-mono text-slate-400 w-14 shrink-0">{r.label}</span>
            <div className="flex-1 h-3 rounded-full bg-slate-800 overflow-hidden">
              <div className={`h-full rounded-full bg-gradient-to-r ${r.color}`} style={{ width: r.w }} />
            </div>
            <span className="text-[10px] font-mono text-cyan-300 w-6 text-right">{r.score[0]}</span>
          </motion.div>
        ))}
      </div>
      <div className="mt-1 text-[9px] font-mono text-slate-500 tracking-wider">RICE — sorted high → low</div>
    </div>
  );
}

/* 7 — Pick: three project cards; a check lands on the chosen one */
function Pick() {
  return (
    <div className="flex gap-3 w-full max-w-sm justify-center">
      {[0, 1, 2].map((i) => {
        const chosen = i === 1;
        return (
          <motion.div
            key={i}
            className="relative flex-1 h-24 rounded-lg border bg-slate-950 flex flex-col items-center justify-center gap-2"
            animate={
              chosen
                ? { borderColor: ["#1e293b", "#22d3ee"], y: [0, -8], boxShadow: ["0 0 0 rgba(0,0,0,0)", "0 0 18px rgba(34,211,238,0.25)"] }
                : { opacity: [1, 0.4] }
            }
            transition={{ ...LOOP, duration: 2.4, repeatType: "reverse" }}
          >
            <div className="w-8 h-1.5 rounded bg-slate-700" />
            <div className="w-6 h-1.5 rounded bg-slate-800" />
            <span className="text-[9px] font-mono text-slate-500">project {String.fromCharCode(65 + i)}</span>
            {chosen && (
              <motion.span
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-cyan-400 text-slate-950 text-[11px] font-bold flex items-center justify-center"
                animate={{ scale: [0, 1], opacity: [0, 1] }}
                transition={{ ...LOOP, duration: 2.4, repeatType: "reverse" }}
              >
                ✓
              </motion.span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

/* 8 — Criteria: a definition-of-done checklist fills in, then a DONE stamp */
function Criteria() {
  const items = ["scope is clear", "success metric set", "evidence plan", "demo-ready"];
  return (
    <div className="w-full max-w-xs space-y-2.5">
      {items.map((t, i) => (
        <div key={t} className="flex items-center gap-2.5">
          <motion.span
            className="w-4 h-4 rounded border border-slate-600 flex items-center justify-center text-[10px] text-slate-950"
            animate={{ backgroundColor: ["#0b1220", "#22d3ee", "#22d3ee"], borderColor: ["#475569", "#22d3ee", "#22d3ee"] }}
            transition={{ ...LOOP, duration: 4, delay: i * 0.5, times: [0, 0.25, 1] }}
          >
            ✓
          </motion.span>
          <span className="text-[11px] font-mono text-slate-300">{t}</span>
        </div>
      ))}
      <motion.div
        className="inline-block text-[9px] font-mono tracking-widest text-emerald-400 border border-emerald-700/50 rounded px-2 py-0.5 mt-1"
        animate={{ opacity: [0, 0, 1, 1, 0] }}
        transition={{ ...LOOP, duration: 4, times: [0, 0.6, 0.7, 0.95, 1] }}
      >
        DONE
      </motion.div>
    </div>
  );
}

/* 9 — Build: an editor fills with code lines as a progress bar completes */
function Build() {
  const lines = [60, 80, 45, 70, 55];
  return (
    <div className="w-full max-w-sm rounded-lg border border-slate-700 bg-slate-950 overflow-hidden">
      <div className="px-3 py-2 border-b border-slate-800 flex items-center gap-2">
        <span className="text-[10px] font-mono text-slate-500">build · in progress</span>
        <div className="ml-auto w-24 h-1.5 rounded-full bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400"
            animate={{ width: ["5%", "100%"] }}
            transition={{ ...LOOP, duration: 3.2 }}
          />
        </div>
      </div>
      <div className="p-3 space-y-1.5 min-h-[78px]">
        {lines.map((w, i) => (
          <motion.div
            key={i}
            className="h-1.5 rounded bg-cyan-500/40"
            style={{ width: `${w}%` }}
            animate={{ opacity: [0.15, 1, 1] }}
            transition={{ ...LOOP, duration: 3.2, delay: i * 0.45, times: [0, 0.2, 1] }}
          />
        ))}
      </div>
    </div>
  );
}

/* 10 — Checkpoint: a runner advances, hits a blocker that clears to green, continues */
function Checkpoint() {
  return (
    <div className="w-full max-w-sm">
      <div className="relative h-10 flex items-center">
        <div className="absolute left-2 right-2 top-1/2 h-1 rounded-full bg-slate-800" />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 left-2 h-1 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-300"
          animate={{ width: ["6%", "44%", "44%", "92%"] }}
          transition={{ ...LOOP, duration: 4, times: [0, 0.35, 0.55, 1] }}
        />
        {/* blocker at midpoint: red → green */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-bold border-2"
          animate={{
            backgroundColor: ["#1f1115", "#1f1115", "#06281f"],
            borderColor: ["#f43f5e", "#f43f5e", "#34d399"],
            color: ["#fb7185", "#fb7185", "#34d399"],
          }}
          transition={{ ...LOOP, duration: 4, times: [0, 0.5, 0.62] }}
        >
          <motion.span
            animate={{ opacity: [1, 1, 0] }}
            transition={{ ...LOOP, duration: 4, times: [0, 0.5, 0.62] }}
            className="absolute"
          >
            ✕
          </motion.span>
          <motion.span
            animate={{ opacity: [0, 0, 1] }}
            transition={{ ...LOOP, duration: 4, times: [0, 0.5, 0.62] }}
            className="absolute"
          >
            ✓
          </motion.span>
        </motion.div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400" />
      </div>
      <div className="mt-2 text-[9px] font-mono text-slate-500 tracking-wider">BLOCKER CLEARED → CONTINUE</div>
    </div>
  );
}

/* 11 — Polish: a rough card refines into a glowing one, with a demo timer */
function Polish() {
  return (
    <div className="w-full max-w-sm flex items-center justify-center gap-6">
      <motion.div
        className="w-28 h-24 rounded-lg flex items-center justify-center"
        animate={{
          borderWidth: [2, 2],
          borderColor: ["#475569", "#22d3ee"],
          boxShadow: ["0 0 0 rgba(0,0,0,0)", "0 0 22px rgba(34,211,238,0.3)"],
          backgroundColor: ["rgba(2,6,23,1)", "rgba(8,51,68,0.25)"],
        }}
        transition={{ ...LOOP, duration: 2.6, repeatType: "reverse" }}
        style={{ borderStyle: "solid" }}
      >
        <motion.span
          className="text-cyan-300 text-lg"
          animate={{ opacity: [0, 1], scale: [0.5, 1], rotate: [0, 20] }}
          transition={{ ...LOOP, duration: 2.6, repeatType: "reverse" }}
        >
          ✦
        </motion.span>
      </motion.div>
      <div className="text-center">
        <motion.div
          className="font-mono text-2xl font-bold text-white"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ ...LOOP, duration: 1 }}
        >
          5:00
        </motion.div>
        <div className="text-[9px] font-mono text-slate-500 tracking-widest mt-1">DEMO READY</div>
      </div>
    </div>
  );
}

/* 12 — Broadcast: a central node shares out to a grid of teammates */
function Broadcast() {
  const peers = [
    { x: "12%", y: "16%" }, { x: "84%", y: "12%" }, { x: "20%", y: "82%" },
    { x: "80%", y: "80%" }, { x: "8%", y: "52%" }, { x: "90%", y: "50%" },
  ];
  return (
    <div className="relative w-full max-w-sm h-36">
      {/* expanding rings */}
      {[0, 1].map((r) => (
        <motion.div
          key={r}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/40"
          animate={{ width: [10, 150], height: [10, 150], opacity: [0.6, 0] }}
          transition={{ ...LOOP, duration: 2.4, delay: r * 1.2 }}
        />
      ))}
      {/* center */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-cyan-500 text-slate-950 text-[9px] font-mono font-bold flex items-center justify-center">
        share
      </div>
      {/* peers */}
      {peers.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 rounded-full bg-slate-700"
          style={{ left: p.x, top: p.y }}
          animate={{ backgroundColor: ["#334155", "#22d3ee", "#334155"], scale: [1, 1.4, 1] }}
          transition={{ ...LOOP, duration: 2.4, delay: 0.6 + (i % 3) * 0.3 }}
        />
      ))}
    </div>
  );
}

/* 13 — Baseline: standard kit modules snap into place, then a STANDARD stamp */
function Baseline() {
  const mods = ["context", "skills", "agents", "MCP"];
  return (
    <div className="w-full max-w-xs">
      <div className="grid grid-cols-2 gap-2">
        {mods.map((m, i) => (
          <motion.div
            key={m}
            className="rounded-lg border border-slate-700 bg-slate-950 py-2.5 text-center text-[10px] font-mono text-cyan-300"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0, 1, 1], scale: [0.8, 1, 1], borderColor: ["#334155", "#0e7490", "#334155"] }}
            transition={{ ...LOOP, duration: 4, delay: i * 0.35, times: [0, 0.25, 1] }}
          >
            {m}
          </motion.div>
        ))}
      </div>
      <motion.div
        className="mt-3 text-center text-[9px] font-mono tracking-[0.3em] text-emerald-400 border border-emerald-700/40 rounded py-1"
        animate={{ opacity: [0, 0, 1, 1] }}
        transition={{ ...LOOP, duration: 4, times: [0, 0.6, 0.72, 1] }}
      >
        STANDARD SETUP ✓
      </motion.div>
    </div>
  );
}

const MAP: Record<ConceptAnim, React.FC> = {
  reframe: Reframe,
  setup: Setup,
  cluster: Cluster,
  fork: Fork,
  handoff: Handoff,
  prioritize: Prioritize,
  pick: Pick,
  criteria: Criteria,
  build: Build,
  checkpoint: Checkpoint,
  polish: Polish,
  broadcast: Broadcast,
  baseline: Baseline,
};

export default function ConceptAnimation({ type }: { type: ConceptAnim }) {
  const Anim = MAP[type] ?? Reframe;
  return (
    <div className="flex items-center justify-center h-44 rounded-xl border border-slate-800 bg-[#070b13] px-6">
      <Anim />
    </div>
  );
}
