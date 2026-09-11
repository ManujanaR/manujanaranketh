"use client";

import { Code2, Cpu, Database, Wrench, Terminal, Shield } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Skills() {
  const categoryIcons = [
    <Code2 key="code" className="w-4 h-4 text-cyan-400" />,
    <Cpu key="cpu" className="w-4 h-4 text-emerald-400" />,
    <Database key="db" className="w-4 h-4 text-cyan-400" />,
    <Wrench key="tool" className="w-4 h-4 text-amber-400" />,
  ];

  return (
    <section id="skills" className="py-20 relative font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 pb-4 border-b border-cyan-500/20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 text-[10px] font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 mb-2">
                <Terminal className="w-3 h-3 text-cyan-400" />
                <span>ARSENAL_MATRIX // SPEC_03</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
                Subsystems & Technical Stack
              </h2>
              <p className="text-slate-400 mt-1 text-xs sm:text-sm max-w-2xl">
                &gt; Stack architecture, backend APIs, relational schemas, and developer pipelines.
              </p>
            </div>

            {/* Beginner Level Telemetry Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#050912] border border-amber-500/40 text-[11px] text-amber-300 hud-cut-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>[PROFICIENCY: BEGINNER_LEVEL // ACTIVE_LEARNER]</span>
            </div>
          </div>
        </div>

        {/* 4 Subsystems Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioData.skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              className="p-5 bg-[#050912] border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between relative hud-panel group"
            >
              {/* Corner crosshairs */}
              <span className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-cyan-500/40" />
              <span className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-cyan-500/40" />

              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-[#070c18] border border-cyan-500/30 flex items-center justify-center">
                      {categoryIcons[i % categoryIcons.length]}
                    </div>
                    <span className="text-[10px] text-slate-500 tracking-wider">
                      MOD_0{i + 1}
                    </span>
                  </div>
                  <span className="text-[9px] px-2 py-0.5 bg-amber-500/10 text-amber-300 border border-amber-500/30 uppercase font-semibold">
                    BEGINNER
                  </span>
                </div>

                <h3 className="text-base font-display font-bold text-white mb-1 tracking-wide">
                  {cat.title}
                </h3>
                <p className="text-[11px] text-slate-400 mb-4 leading-relaxed">
                  {cat.description}
                </p>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-1.5">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`text-[11px] px-2 py-1 transition-all ${
                        skill.highlight
                          ? "bg-[#071322] text-cyan-300 border border-cyan-500/40 shadow-[0_0_8px_rgba(0,240,255,0.15)]"
                          : "bg-[#070c14] text-slate-300 border border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Telemetry */}
              <div className="mt-5 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[9px] text-slate-500 tracking-wider">
                <span>TIER: FOUNDATION</span>
                <span className="text-cyan-400">READY</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
