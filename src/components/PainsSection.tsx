import React from "react";
import { motion } from "motion/react";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { pains } from "../data";
import Reveal from "./Reveal";

export default function PainsSection() {
  return (
    <section
      id="challenges"
      className="py-24 px-4 md:px-12 lg:px-24 xl:pl-36 bg-[#090d16] border-y border-slate-900"
    >
      <div className="max-w-7xl flex flex-col space-y-10">
        <Reveal className="text-left max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-rose-400 font-mono text-sm uppercase tracking-widest font-semibold">
            <AlertTriangle className="w-4 h-4" />
            The Challenges
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Which of These Slow You Down Today — and What Replaces Each One?
          </h2>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            You'll recognize the pains on the left. By the end of the workshop, the right column is
            how you work.
          </p>
        </Reveal>

        <div className="flex flex-col gap-3">
          {/* column labels */}
          <div className="hidden md:grid grid-cols-2 gap-4 px-5 font-mono text-[0.65rem] tracking-widest uppercase">
            <span className="text-rose-400">The pain today</span>
            <span className="text-cyan-300">What you'll do instead</span>
          </div>

          {pains.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="grid md:grid-cols-2 gap-4 rounded-2xl border border-slate-800 bg-[#0c101c] p-5 hover:border-slate-600 transition-colors"
            >
              <div className="flex gap-3">
                <span className="text-rose-400 font-mono text-sm font-bold shrink-0">{p.n}</span>
                <p className="text-slate-300">{p.pain}</p>
              </div>
              <div className="flex gap-3 md:border-l border-slate-800 md:pl-5">
                <ArrowRight className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                <p className="text-white font-medium">{p.solution}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
