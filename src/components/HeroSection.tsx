import React from "react";
import { motion } from "motion/react";
import { Check, ArrowDown } from "lucide-react";
import { heroChecklist } from "../data";

export default function HeroSection() {
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center px-4 md:px-12 lg:px-24 xl:pl-36 py-20 overflow-hidden"
    >
      {/* faint grid */}
      <div
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34,211,238,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.05) 1px, transparent 1px)",
          backgroundSize: "46px 46px",
          maskImage: "radial-gradient(ellipse at 30% 40%, #000 30%, transparent 80%)",
        }}
      />

      <div className="relative max-w-7xl w-full">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] text-cyan-300 mb-6"
        >
          AM Consulting · Product Manager Workshop
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="font-display font-bold text-5xl md:text-7xl lg:text-8xl leading-[0.95] text-white"
          style={{ textShadow: "0 0 50px rgba(34,211,238,0.25)" }}
        >
          AI for
          <br />
          Product Managers
        </motion.h1>

        <div className="mt-12 grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2 className="font-display font-semibold text-3xl md:text-4xl leading-tight text-white">
              Become the product manager AI was built for.
            </h2>
            <p className="mt-4 text-2xl text-cyan-300 font-display font-bold">
              Less grunt work. More of the decisions that matter.
            </p>
            <p className="mt-6 text-slate-300 text-base md:text-lg leading-relaxed max-w-xl">
              A hands-on workshop that turns AI into your everyday product partner — so you ship
              faster, automate the repetitive work, and spend your judgment where it counts.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button
                onClick={() => go("skills")}
                className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg text-sm font-mono font-bold cursor-pointer hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
              >
                See What You'll Learn
              </button>
              <button
                onClick={() => go("pillars")}
                className="px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400 text-slate-100 rounded-lg text-sm font-mono font-bold cursor-pointer transition-all"
              >
                How It Works
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="rounded-2xl border border-slate-800 bg-[#0b101c]/80 backdrop-blur p-7 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6 font-mono text-[0.7rem] tracking-widest text-slate-400 uppercase">
              <span>In this workshop, you'll learn to</span>
              <span className="text-emerald-400">●</span>
            </div>
            <ul className="space-y-4">
              {heroChecklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-slate-100">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-6 left-4 md:left-12 lg:left-24 xl:left-36 flex items-center gap-2 font-mono text-[0.65rem] tracking-widest text-slate-500">
        SCROLL <ArrowDown className="w-3 h-3 animate-bounce" />
      </div>
    </section>
  );
}
