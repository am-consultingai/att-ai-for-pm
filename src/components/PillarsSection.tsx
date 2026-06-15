import React from "react";
import { motion } from "motion/react";
import { Layers } from "lucide-react";
import { pillars } from "../data";
import Reveal from "./Reveal";

export default function PillarsSection() {
  return (
    <section
      id="pillars"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 border-b border-slate-900"
    >
      <div className="max-w-7xl flex flex-col space-y-10">
        <Reveal className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
            <Layers className="w-4 h-4" />
            The Three Pillars of the Workshop
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How Does the Workshop Take You From Concepts to a Real Deliverable?
          </h2>
          <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
            In three pillars — learn the skills, see them work, then build your own.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl border p-7 transition-all ${
                p.highlight
                  ? "border-cyan-500/50 bg-gradient-to-b from-cyan-500/10 to-transparent"
                  : "border-slate-800 bg-[#0c101c] hover:border-slate-600"
              }`}
            >
              <div
                className={`font-display text-5xl font-bold ${
                  p.highlight ? "text-cyan-500/40" : "text-slate-700"
                }`}
              >
                {p.n}
              </div>
              <div className="mt-3 font-mono text-[0.65rem] tracking-widest uppercase text-cyan-400">
                {p.kicker}
              </div>
              <h3
                className={`mt-2 font-display text-2xl font-bold ${
                  p.highlight ? "text-cyan-300" : "text-white"
                }`}
              >
                {p.title}
              </h3>
              <p className="mt-3 text-sm text-slate-300 leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
