"use client";

import { Calendar, Terminal, CheckCircle2, Shield } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Journey() {
  return (
    <section id="journey" className="py-20 relative font-mono">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 pb-4 border-b border-cyan-500/20">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 text-[10px] font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 mb-2">
            <Terminal className="w-3 h-3 text-cyan-400" />
            <span>FLIGHT_RECORDER // SPEC_05</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Operational History & Logs
          </h2>
          <p className="text-slate-400 mt-1 text-xs sm:text-sm">
            &gt; Academic milestones, technical lead deployments, and architectural explorations.
          </p>
        </div>

        {/* Timeline Line */}
        <div className="relative border-l border-cyan-500/30 ml-3 md:ml-6 space-y-10">
          {portfolioData.journey.map((item, idx) => (
            <div key={idx} className="relative pl-6 md:pl-8 group">
              {/* Timeline Reticle Dot */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-black border border-cyan-400 group-hover:bg-cyan-400 group-hover:shadow-[0_0_10px_#00f0ff] transition-all" />

              <div className="p-5 sm:p-6 bg-[#050912] border border-slate-800 hover:border-cyan-500/40 transition-all hud-panel relative">
                {/* Corner crosshair */}
                <span className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-cyan-400" />

                {/* Log Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800/80 text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-cyan-950/40 text-cyan-300 border border-cyan-500/30 font-bold">
                      [{item.period}]
                    </span>
                    <span className="text-slate-400 font-bold">
                      // {item.organization}
                    </span>
                  </div>
                  <span className="text-[10px] text-emerald-400">STATUS: LOGGED</span>
                </div>

                <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-2">
                  {item.role}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Protocol Highlights */}
                <div className="space-y-1.5 pt-3 border-t border-slate-800/80">
                  {item.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-400">
                      <span className="text-emerald-400 text-[10px] mt-0.5">[OK]</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
