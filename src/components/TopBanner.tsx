import React from "react";

const BASE = import.meta.env.BASE_URL;
const AM_LOGO = `${BASE}img/am-logo.png`;
const ATT_LOGO = `${BASE}img/att.png`;
const AM_URL = "https://www.amconsultingai.com";

// Primary section anchors
const NAV: [string, string][] = [
  ["Challenges", "challenges"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Agenda", "agenda"],
];

export default function TopBanner() {
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 w-full border-b border-slate-800 bg-[#060913]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* AM Consulting logo → site */}
        <a
          href={AM_URL}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 transition-opacity hover:opacity-80"
          aria-label="AM Consulting — amconsultingai.com"
        >
          <img
            src={AM_LOGO}
            alt="AM Consulting"
            className="h-8 md:h-9 w-auto object-contain"
            style={{
              filter:
                "brightness(2.1) contrast(1.05) saturate(1.2) drop-shadow(0 0 7px rgba(56,189,248,0.4))",
            }}
          />
        </a>

        {/* Beat navigation (mirrors the floating rail) */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map(([label, id]) => (
            <button
              key={id}
              onClick={() => go(id)}
              className="px-4 py-2 rounded-lg text-sm font-mono font-semibold uppercase tracking-widest text-slate-300 hover:text-cyan-300 hover:bg-white/5 transition-all cursor-pointer"
            >
              {label}
            </button>
          ))}
        </nav>

        {/* AT&T logo */}
        <img src={ATT_LOGO} alt="AT&T" className="h-7 md:h-8 w-auto object-contain shrink-0" />
      </div>
    </div>
  );
}
