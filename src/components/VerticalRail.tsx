import React, { useEffect, useState } from "react";

const SECTIONS: { id: string; label: string }[] = [
  { id: "top", label: "Overview" },
  { id: "challenges", label: "Challenges" },
  { id: "pillars", label: "Pillars" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "walkaway", label: "Payoff" },
  { id: "agenda", label: "Agenda" },
  { id: "author", label: "About" },
];

export default function VerticalRail() {
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0);

      const mid = window.scrollY + window.innerHeight * 0.4;
      let cur = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && mid >= el.offsetTop) cur = s.id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <nav
      aria-label="Site map"
      className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden xl:block select-none"
    >
      <div className="mb-4 ml-[1px] font-mono text-[9px] tracking-[0.3em] text-slate-600 uppercase">
        Site Map
      </div>
      <div className="relative flex flex-col justify-between h-[400px]">
        {/* track */}
        <div className="absolute left-[5px] top-1.5 bottom-1.5 w-[2px] bg-slate-800 rounded-full" />
        {/* glowing scroll-progress fill */}
        <div
          className="absolute left-[5px] top-1.5 w-[2px] rounded-full bg-gradient-to-b from-cyan-300 to-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.6)] transition-[height] duration-150 ease-out"
          style={{ height: `calc(${progress * 100}% - 3px)` }}
        />

        {SECTIONS.map((s) => {
          const on = active === s.id;
          return (
            <button
              key={s.id}
              onClick={() => go(s.id)}
              className="group relative flex items-center gap-3 cursor-pointer focus:outline-none"
            >
              <span
                className={`relative z-10 w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                  on
                    ? "bg-cyan-400 border-cyan-400 shadow-[0_0_9px_#22d3ee] scale-110"
                    : "bg-[#060913] border-slate-600 group-hover:border-slate-400"
                }`}
              />
              <span
                className={`font-mono text-[11px] tracking-wider whitespace-nowrap transition-all duration-200 ${
                  on
                    ? "text-cyan-300 font-semibold translate-x-0"
                    : "text-slate-500 group-hover:text-slate-300"
                }`}
              >
                {s.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
