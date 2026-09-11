"use client";

import { ExternalLink, FolderGit2, Github, Terminal, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Projects() {
  const projects = portfolioData.otherProjects;

  return (
    <section id="projects" className="py-20 relative font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 pb-4 border-b border-cyan-500/20">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 text-[10px] font-mono tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 mb-2">
            <FolderGit2 className="w-3 h-3 text-cyan-400" />
            <span>REPOSITORY_INDEX // SPEC_04</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Project Archives & Prototypes
          </h2>
          <p className="text-slate-400 mt-1 text-xs sm:text-sm">
            &gt; Secondary systems, API logic, and architectural prototypes.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((item, idx) => (
            <div
              key={item.id}
              className="p-6 bg-[#050912] border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between relative hud-panel group"
            >
              {/* Corner crosshairs */}
              <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t border-l border-cyan-500/40" />
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b border-r border-cyan-500/40" />

              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400 text-xs font-bold font-mono">
                      [ARCHIVE_0{idx + 1}]
                    </span>
                    <span className="text-[10px] px-2 py-0.5 bg-cyan-950/40 text-cyan-300 border border-cyan-800/40">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-cyan-950/30 border border-slate-800 hover:border-cyan-500/30 transition-all"
                        title="View Source on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {item.liveUrl && item.liveUrl !== "#" && (
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-slate-400 hover:text-cyan-300 hover:bg-cyan-950/30 border border-slate-800 hover:border-cyan-500/30 transition-all"
                        title="Launch Preview"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-1.5 mb-5 pt-3 border-t border-slate-800/80">
                  {item.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="text-cyan-400 text-[10px] mt-0.5">--&gt;</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-[10px] bg-[#070e1a] text-slate-300 border border-slate-800 font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
