"use client";

import { ArrowUp, Github, Linkedin, Mail, ShieldAlert } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-10 border-t border-cyan-500/20 bg-[#030508]/90 text-slate-400 font-mono text-xs relative">
      {/* Top Accent Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Left: Emblem & System Signature */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 hud-cut-sm bg-cyan-950/40 border border-cyan-500/40 flex items-center justify-center text-cyan-300 font-mono font-black text-xs tracking-wider select-none shrink-0 shadow-[0_0_12px_rgba(0,240,255,0.2)]">
            MR
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-slate-200 font-bold tracking-wider uppercase text-xs">
                {portfolioData.personal.name}
              </p>
              <span className="text-[10px] text-cyan-400/80 px-1.5 py-0.2 border border-cyan-500/30 bg-cyan-950/30">
                CONSOLE_ACTIVE
              </span>
            </div>
            <p className="text-slate-500 text-[10px] mt-0.5 tracking-tight">
              // NEXT.JS 14 • THREE.JS PARTICLES • TAILWIND CSS • HOSTED_ON_VERCEL
            </p>
          </div>
        </div>

        {/* Center: Live Terminal Session Ribbon */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 border border-cyan-500/20 bg-black/40 text-[10px] text-cyan-400/80">
          <ShieldAlert className="w-3 h-3 text-cyan-400" />
          <span>TERMINAL_SESSION // ENCRYPTED_SSL</span>
        </div>

        {/* Right: Quick Links & Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 border border-cyan-500/20 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-colors"
            title="GitHub"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 border border-cyan-500/20 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="p-2 border border-cyan-500/20 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-colors"
            title="Email"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={scrollToTop}
            className="ml-2 px-2.5 py-1.5 border border-cyan-500/30 bg-cyan-950/30 text-cyan-400 hover:bg-cyan-400 hover:text-black font-mono text-[10px] uppercase tracking-widest transition-all flex items-center gap-1"
            title="Return to top"
          >
            <ArrowUp className="w-3 h-3" />
            <span className="hidden sm:inline">TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
