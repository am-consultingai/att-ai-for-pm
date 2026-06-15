import React from "react";
import TopBanner from "./components/TopBanner";
import VerticalRail from "./components/VerticalRail";
import HeroSection from "./components/HeroSection";
import PainsSection from "./components/PainsSection";
import PillarsSection from "./components/PillarsSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import WalkawaySection from "./components/WalkawaySection";
import AgendaSection from "./components/AgendaSection";
import AboutSection from "./components/AboutSection";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#060913] text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950 overflow-x-hidden">

      {/* Background ambient lighting effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[35%] right-10 w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-10 w-[500px] h-[500px] rounded-full bg-rose-500/5 blur-[130px] pointer-events-none z-0" />

      {/* Co-branded logo banner */}
      <TopBanner />

      {/* Floating dynamic site map (hidden on small screens) */}
      <VerticalRail />

      <main className="relative z-10 pt-16">
        {/* Hero: AI for Product Managers */}
        <HeroSection />

        {/* 1. Which of these slow you down — and what replaces each one? */}
        <PainsSection />

        {/* 2. The three pillars of the workshop */}
        <PillarsSection />

        {/* 3. What exactly will you learn to do? */}
        <SkillsSection />

        {/* 4. Which projects will you build — and with what tools? */}
        <ProjectsSection />

        {/* 5. What will you walk away with? */}
        <WalkawaySection />

        {/* 6. The agenda */}
        <AgendaSection />

        {/* 7. Who's teaching this, and why? */}
        <AboutSection />
      </main>

    </div>
  );
}
