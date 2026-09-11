"use client";

import { ExternalLink, Github, Layers, ShieldCheck, Database, Cloud, Cpu, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function FeaturedProject() {
  const project = portfolioData.featuredProject;

  return (
    <section id="featured" className="py-20 relative font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dossier Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 pb-4 border-b border-cyan-500/20">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 text-[10px] font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 mb-2">
              <Cpu className="w-3 h-3 text-cyan-400" />
              <span>MISSION_DOSSIER // FLAGSHIP_01</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
              {project.title}
            </h2>
            <p className="text-cyan-300/80 text-xs sm:text-sm mt-1 max-w-2xl">
              &gt; {project.tagline}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-bold text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.35)] transition-all hud-cut-sm flex items-center gap-1.5"
              >
                <span>[TEST_LIVE_APP]</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs text-slate-300 hover:text-cyan-300 bg-[#070b12] hover:bg-cyan-950/20 border border-slate-800 hover:border-cyan-500/30 transition-all flex items-center gap-1.5"
              >
                <Github className="w-3.5 h-3.5" />
                <span>SOURCE_CODE</span>
              </a>
            )}
          </div>
        </div>

        {/* Content Modules */}
        <div className="space-y-6">
          {/* Executive Overview Panel */}
          <div className="p-6 bg-[#050912] border border-cyan-500/25 relative hud-panel">
            {/* Corner Crosshairs */}
            <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-cyan-400" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t border-r border-cyan-400" />
            <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b border-l border-cyan-400" />
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-cyan-400" />

            <div className="flex items-center justify-between text-[10px] text-cyan-400/60 pb-2 mb-3 border-b border-cyan-500/10">
              <span>SPEC_SECTION: 01 // ARCHITECTURAL_OBJECTIVE</span>
              <span>DEPLOYMENT_ENV: VERCEL_PROD</span>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">
              {project.description}
            </p>

            {/* Tags as Cyber Micro-Chips */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-[11px] font-mono bg-[#070e1a] text-cyan-300 border border-cyan-500/25"
                >
                  [{tag}]
                </span>
              ))}
            </div>
          </div>

          {/* Subsystem Architecture Matrix */}
          <div className="p-6 bg-[#050912] border border-slate-800 relative">
            <div className="flex items-center justify-between text-[10px] text-cyan-400/70 pb-3 mb-4 border-b border-slate-800">
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-widest text-white">
                <Layers className="w-3.5 h-3.5 text-cyan-400" />
                Subsystem Architecture Matrix
              </span>
              <span>FOUR-TIER_DECOUPLED_STACK</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Frontend */}
              <div className="p-4 bg-[#070c16] border border-cyan-500/20 hover:border-cyan-500/50 transition-all">
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-bold mb-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>FRONTEND_LAYER</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  {project.architecture?.frontend}
                </p>
                <div className="text-[10px] text-cyan-500/60 mt-3 pt-2 border-t border-slate-800">
                  STATUS: OPERATIONAL
                </div>
              </div>

              {/* Backend */}
              <div className="p-4 bg-[#070c16] border border-emerald-500/20 hover:border-emerald-500/50 transition-all">
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>BACKEND_KERNEL</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  {project.architecture?.backend}
                </p>
                <div className="text-[10px] text-emerald-500/60 mt-3 pt-2 border-t border-slate-800">
                  STATUS: SECURED // RBAC
                </div>
              </div>

              {/* Database */}
              <div className="p-4 bg-[#070c16] border border-cyan-500/20 hover:border-cyan-500/50 transition-all">
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-bold mb-1">
                  <Database className="w-3.5 h-3.5" />
                  <span>DATABASE_VAULT</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  {project.architecture?.database}
                </p>
                <div className="text-[10px] text-cyan-500/60 mt-3 pt-2 border-t border-slate-800">
                  STATUS: REALTIME_SYNC
                </div>
              </div>

              {/* Cloud Storage */}
              <div className="p-4 bg-[#070c16] border border-amber-500/20 hover:border-amber-500/50 transition-all">
                <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold mb-1">
                  <Cloud className="w-3.5 h-3.5" />
                  <span>STORAGE_BUCKET</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mt-2">
                  {project.architecture?.storage}
                </p>
                <div className="text-[10px] text-amber-500/60 mt-3 pt-2 border-t border-slate-800">
                  STATUS: ENCRYPTED_DRIVE
                </div>
              </div>
            </div>
          </div>

          {/* Key Engineering Accomplishments / Protocols */}
          <div className="p-6 bg-[#050912] border border-slate-800 relative">
            <div className="flex items-center justify-between text-[10px] text-slate-400 pb-3 mb-4 border-b border-slate-800">
              <span className="flex items-center gap-2 font-bold uppercase tracking-widest text-white">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Verified Engineering Highlights & Protocols
              </span>
              <span className="text-emerald-400">PASSED_ALL_TESTS</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {project.highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-[#070c16] border border-slate-800/80 flex items-start gap-2.5 text-xs text-slate-300"
                >
                  <span className="text-cyan-400 font-mono font-bold mt-0.5">
                    [0{idx + 1}]
                  </span>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
