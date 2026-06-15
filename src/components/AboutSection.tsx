import React from "react";
import { Award, Linkedin, Mail } from "lucide-react";

const AVISHAY_PHOTO = `${import.meta.env.BASE_URL}img/avishay.png`;
const LINKEDIN_URL = "https://www.linkedin.com/in/avishay-meron/";
const CONTACT_MAILTO =
  "mailto:office@amconsultingai.com?subject=Request%20for%20a%20tailored%20keynote/workshop";

export default function AboutSection() {
  return (
    <footer id="author" className="bg-[#070b13] pt-24 pb-16 px-4 md:px-12 lg:px-24 xl:pl-36 text-left border-t border-slate-900">
      <div className="max-w-7xl flex flex-col space-y-16">

        {/* About the Author */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait + stats */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 p-3 shadow-2xl">
              <img
                src={AVISHAY_PHOTO}
                alt="Avishay Meron"
                referrerPolicy="no-referrer"
                className="w-full h-auto aspect-square object-cover rounded-2xl"
              />
              <div className="absolute top-6 right-6 bg-slate-950 px-3 py-1 text-xs font-mono border border-slate-800 text-slate-300 font-bold uppercase rounded-full">
                AM CONSULTING
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 w-full max-w-sm mt-4 text-center">
              <div className="p-3 bg-[#0b101c] border border-slate-800/80 rounded-xl">
                <span className="block text-xl font-mono font-extrabold text-cyan-300">10+</span>
                <span className="text-xs font-mono uppercase text-slate-300 block tracking-wider">AI Patents</span>
              </div>
              <div className="p-3 bg-[#0b101c] border border-slate-800/80 rounded-xl">
                <span className="block text-xl font-mono font-extrabold text-cyan-300">10+ yrs</span>
                <span className="text-xs font-mono uppercase text-slate-300 block tracking-wider">Taming AI</span>
              </div>
              <div className="p-3 bg-[#0b101c] border border-slate-800/80 rounded-xl">
                <span className="block text-xl font-mono font-extrabold text-cyan-300">CEO</span>
                <span className="text-xs font-mono uppercase text-slate-300 block tracking-wider">&amp; Founder</span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-cyan-300 font-mono text-sm uppercase tracking-widest font-semibold">
              <Award className="w-4 h-4" />
              About the Author
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Who's Teaching This, and Why?
            </h2>

            <p className="text-white text-xl md:text-2xl font-display font-bold leading-snug">
              Avishay Meron — CEO &amp; Founder of AM Consulting.
            </p>

            <p className="text-slate-200 text-base md:text-lg font-sans leading-relaxed">
              Avishay Meron has been "taming" Artificial Intelligence for over a decade, bringing rich and unique experience to the forefront of technology. As CEO and Founder of AM Consulting, he guides organizations through the adoption and implementation of AI solutions.
            </p>

            <p className="text-slate-300 text-base font-sans pl-4 border-l border-cyan-500/30">
              With over 10 patents in the field of AI, he specializes in making complex AI concepts accessible to any audience — transforming technology into a practical, everyday work partner.
            </p>

            {/* Links */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={CONTACT_MAILTO}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg text-sm font-mono font-bold cursor-pointer hover:shadow-lg transition-all"
              >
                <Mail className="w-4 h-4" />
                Request a Tailored Workshop
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-slate-100 rounded-lg text-sm font-mono font-bold cursor-pointer transition-all"
              >
                <Linkedin className="w-4 h-4 text-cyan-300" />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-900/50 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-slate-300 gap-4">
          <span>© 2026 AM Consulting. All rights reserved.</span>
          <span>Designing AI-Fueled Systems</span>
        </div>

      </div>
    </footer>
  );
}
