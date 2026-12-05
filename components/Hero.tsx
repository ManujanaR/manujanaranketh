"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, ExternalLink, Github, Linkedin } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import ParticleHead from "@/components/ParticleHead";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="about" className="relative pt-28 pb-20 md:pt-36 md:pb-24 overflow-hidden">
      {/* Background Cyber Laser Grids & Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[500px] bg-gradient-to-b from-cyan-500/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Terminal Session Ribbon */}
        <div className="flex items-center gap-3 text-[11px] font-mono text-cyan-400/80 mb-6 select-none">
          <span className="px-2 py-0.5 bg-cyan-950/40 border border-cyan-500/30 tracking-widest text-[10px]">
            SEC_LEVEL // CADET_01
          </span>
          <span className="text-slate-600">//</span>
          <span className="text-slate-400 tracking-wider">INITIALIZE_OPERATOR_DOSSIER: [0xMR]</span>
        </div>

        {/* Main Command Center Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Operator Profile */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#050912] border border-cyan-500/30 text-xs font-mono text-cyan-300 hud-cut-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>[STATUS: BEGINNER_LEVEL // OPEN_TO_INTERNSHIPS & COLLAB]</span>
            </div>

            {/* Display Headings */}
            <div>
              <p className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-1">
                // SYSTEM_IDENTITY
              </p>
              <h1 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-white uppercase">
                {portfolioData.personal.name}
              </h1>
              <p className="text-lg sm:text-xl font-mono text-cyan-300/90 mt-2 font-medium">
                &gt; {portfolioData.personal.headline}
              </p>
            </div>

            {/* Bio Card */}
            <div className="p-4 sm:p-5 bg-[#070b14]/90 border border-cyan-500/20 hud-panel relative">
              <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400/60 pb-2 mb-3 border-b border-cyan-500/10">
                <span>FILE: OPERATOR_BIO.DAT</span>
                <span>ENC: UTF-8</span>
              </div>
              <p className="text-sm sm:text-base text-slate-300 font-mono leading-relaxed">
                {portfolioData.personal.bio}
              </p>
            </div>

            {/* Tactical Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#featured"
                className="px-5 py-2.5 text-xs font-mono font-bold tracking-wider text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all hud-cut-sm flex items-center gap-2"
              >
                <span>[INSPECT_FLAGSHIP_SYS]</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-xs font-mono text-slate-300 hover:text-cyan-300 bg-[#070b12] hover:bg-cyan-950/20 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GITHUB_INDEX</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>

              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-xs font-mono text-slate-300 hover:text-cyan-300 bg-[#070b12] hover:bg-cyan-950/20 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center gap-2"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                <span>LINKEDIN_NET</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>

              <button
                onClick={handleCopyEmail}
                className="px-4 py-2.5 text-xs font-mono text-slate-400 hover:text-cyan-300 bg-[#070b12] hover:bg-cyan-950/20 border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center gap-2"
                title="Copy Comms Address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">[COPIED_TO_CLIPBOARD]</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{portfolioData.personal.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Hologram Viewport */}
          <div className="lg:col-span-5 relative">
            <div className="p-3 bg-[#050812] border border-cyan-500/30 relative">
              {/* Corner Crosshairs */}
              <span className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
              <span className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
              <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
              <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-cyan-400" />

              {/* Viewport Header */}
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-cyan-500/20 text-[10px] font-mono text-cyan-400/80">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  HOLOGRAM_FEED // 0xMR_RENDER
                </span>
                <span>PARTICLES: 4,820_ACTIVE</span>
              </div>

              {/* 3D Particle Canvas */}
              <ParticleHead />

              {/* Viewport Footer Telemetry */}
              <div className="flex items-center justify-between pt-2 mt-2 border-t border-cyan-500/10 text-[9px] font-mono text-slate-500">
                <span>DEPTH: 3D_VOLUMETRIC</span>
                <span>FLOW_STATE: LOCKED_STABLE</span>
                <span>RES: 60_FPS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Console Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-10 mt-10 border-t border-cyan-500/20">
          {portfolioData.personal.stats.map((stat, i) => (
            <div
              key={i}
              className="p-3.5 bg-[#050912] border border-slate-800 hover:border-cyan-500/40 transition-all font-mono"
            >
              <div className="flex items-center justify-between text-[10px] text-cyan-400/70 mb-1">
                <span>[TELEMETRY_0{i + 1}]</span>
                <span className="text-slate-600">0x{i + 1}F</span>
              </div>
              <div className="text-xs text-slate-400">{stat.label}</div>
              <div className="text-sm font-bold text-white tracking-wide mt-0.5">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
