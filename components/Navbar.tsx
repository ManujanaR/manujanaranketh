"use client";

import { useState } from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, Menu, X, Activity } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { num: "01", label: "ABOUT", href: "#about" },
    { num: "02", label: "FLAGSHIP", href: "#featured" },
    { num: "03", label: "ARSENAL", href: "#skills" },
    { num: "04", label: "PROJECTS", href: "#projects" },
    { num: "05", label: "LOGS", href: "#journey" },
    { num: "06", label: "COMMS", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#030508]/90 backdrop-blur-md border-b border-cyan-500/20">
      {/* Top micro telemetry ribbon */}
      <div className="hidden sm:flex items-center justify-between px-4 sm:px-8 py-0.5 bg-[#050912] border-b border-cyan-500/10 text-[10px] text-cyan-400/70 font-mono tracking-widest uppercase select-none">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            SYS: ONLINE
          </span>
          <span className="text-slate-600">|</span>
          <span>DEV_ID: 0xMR // MANUJANA RANKETH</span>
          <span className="text-slate-600">|</span>
          <span>LOC: 06°55&apos;N 79°52&apos;E [SRI LANKA]</span>
        </div>
        <div className="flex items-center gap-3 text-slate-500">
          <span className="text-emerald-400 flex items-center gap-1">
            <Activity className="w-3 h-3 text-emerald-400" />
            CLEARANCE: JUNIOR_LEVEL
          </span>
          <span>VER: 2.4.0</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Brand Emblem */}
          <Link href="/" className="flex items-center gap-3 group select-none">
            <div className="relative w-9 h-9 bg-[#070d18] border border-cyan-500/40 hud-cut-sm flex items-center justify-center text-cyan-300 font-mono font-bold tracking-widest shadow-[0_0_15px_rgba(0,240,255,0.15)] group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(0,240,255,0.35)] transition-all">
              <span className="text-xs">MR</span>
              {/* Corner reticles */}
              <span className="absolute top-0 left-0 w-1 h-1 bg-cyan-400" />
              <span className="absolute bottom-0 right-0 w-1 h-1 bg-cyan-400" />
            </div>

            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-wide text-white group-hover:text-cyan-300 transition-colors">
                MANUJANA.DEV
              </span>
              <span className="text-[9px] font-mono tracking-widest text-cyan-400/80 uppercase">
                [ FULL-STACK_OPERATOR ]
              </span>
            </div>
          </Link>

          {/* Desktop HUD Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-xs font-mono tracking-wider text-slate-400 hover:text-cyan-300 hover:bg-cyan-950/30 border border-transparent hover:border-cyan-500/30 transition-all"
              >
                <span className="text-cyan-500/50 mr-1">{link.num}_</span>
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Links */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-cyan-300 hover:bg-cyan-950/20 border border-slate-800 hover:border-cyan-500/30 transition-all text-xs"
              title="GitHub Telemetry"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-cyan-300 hover:bg-cyan-950/20 border border-slate-800 hover:border-cyan-500/30 transition-all text-xs"
              title="LinkedIn Network"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="px-3.5 py-1.5 text-xs font-mono font-semibold tracking-wider text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all hud-cut-sm flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>[INIT_COMMS]</span>
            </a>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-cyan-400 hover:bg-cyan-950/30 border border-cyan-500/30"
              aria-label="Toggle Navigation Console"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div id="mobile-navigation" className="lg:hidden bg-[#050912] border-t border-cyan-500/20 px-4 py-4 space-y-2 font-mono">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-xs text-slate-300 hover:text-cyan-300 hover:bg-cyan-950/40 border-l-2 border-transparent hover:border-cyan-400 transition-all"
            >
              <span className="text-cyan-500 mr-2">{link.num}_</span>
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-cyan-400 text-[10px]">LOC: SRI LANKA // GMT+5:30</span>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              className="px-3 py-1 bg-cyan-400 text-black font-semibold text-xs hud-cut-sm"
            >
              CONTACT
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
