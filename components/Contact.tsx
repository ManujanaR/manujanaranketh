"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink, Github, Linkedin, MessageSquare, Send, Terminal, Radio } from "lucide-react";
import { portfolioData } from "@/data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(
      formData.subject || `[PORTFOLIO_INQUIRY] from ${formData.name}`
    )}&body=${encodeURIComponent(
      `OPERATOR CONTACT TRANSMISSION\n--------------------------------\nSENDER: ${formData.name}\nEMAIL: ${formData.email}\nTIMESTAMP: ${new Date().toISOString()}\n--------------------------------\nPAYLOAD:\n${formData.message}\n`
    )}`;
    window.location.href = mailtoUrl;
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden border-t border-cyan-500/10">
      {/* Background Ambience */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[350px] bg-cyan-500/5 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 font-mono text-xs uppercase tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 mb-3 hud-cut-sm">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>SEC_06 // COMMS_UPLINK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight uppercase">
            Initialize Communication
          </h2>
          <p className="text-slate-400 mt-3 font-mono text-xs sm:text-sm">
            Open for software engineering roles, technical internships, and collaborative developer projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto">
          {/* Direct Transmission Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="hud-panel p-6 sm:p-8 relative space-y-6">
              {/* Corner Reticles */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400 pointer-events-none" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400 pointer-events-none" />

              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4">
                <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  Direct Channels
                </h3>
                <span className="font-mono text-[10px] text-cyan-400/80 px-2 py-0.5 border border-cyan-500/30 bg-cyan-950/30">
                  READY
                </span>
              </div>

              <p className="font-mono text-xs text-slate-400 leading-relaxed">
                Reach out via encrypted email or connect through professional networks for inquiries and project dispatches.
              </p>

              {/* Email Box */}
              <div className="p-4 bg-black/50 border border-cyan-500/20 hud-cut-sm">
                <span className="font-mono text-[10px] text-cyan-400/70 uppercase tracking-wider block mb-1">
                  // PRIMARY_ELECTRONIC_MAIL
                </span>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="font-mono text-xs sm:text-sm font-semibold text-cyan-300 hover:text-white transition-colors truncate"
                  >
                    {portfolioData.personal.email}
                  </a>
                  <button
                    onClick={handleCopy}
                    className="p-1.5 border border-cyan-500/30 text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors shrink-0"
                    title="Copy Email"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* LinkedIn Box */}
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-black/50 border border-cyan-500/20 hover:border-cyan-400/60 transition-all block group hud-cut-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider block mb-0.5">
                      // PROFESSIONAL_NETWORK
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-cyan-300 flex items-center gap-1.5">
                      <Linkedin className="w-4 h-4 text-cyan-400" />
                      Manujana Ranketh on LinkedIn
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                </div>
              </a>

              {/* GitHub Box */}
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-black/50 border border-cyan-500/20 hover:border-cyan-400/60 transition-all block group hud-cut-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-slate-500 uppercase tracking-wider block mb-0.5">
                      // VERSION_CONTROL_REPOSITORIES
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-cyan-300 flex items-center gap-1.5">
                      <Github className="w-4 h-4 text-cyan-400" />
                      github.com/mrmanujana-spec
                    </span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 transition-colors" />
                </div>
              </a>
            </div>
          </div>

          {/* Interactive Comms Terminal Form */}
          <div className="lg:col-span-7">
            <div className="hud-panel p-6 sm:p-8 relative">
              {/* Reticles */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400 pointer-events-none" />
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400 pointer-events-none" />

              <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4 mb-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-cyan-400" />
                    Dispatch Terminal Buffer
                  </h3>
                  <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                    Prepares an encoded payload directly to operator inbox.
                  </p>
                </div>
                <span className="font-mono text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 hidden sm:inline-block">
                  INPUT_CHANNEL_OPEN
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-[10px] text-cyan-400/80 uppercase tracking-wider mb-1.5">
                      // IDENTIFIER: SENDER_NAME
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      required
                      placeholder="e.g. Alex Mercer"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-black/60 border border-cyan-500/20 text-xs sm:text-sm font-mono text-cyan-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block font-mono text-[10px] text-cyan-400/80 uppercase tracking-wider mb-1.5">
                      // ADDRESS: RETURN_EMAIL
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      required
                      placeholder="e.g. alex@enterprise.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-black/60 border border-cyan-500/20 text-xs sm:text-sm font-mono text-cyan-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block font-mono text-[10px] text-cyan-400/80 uppercase tracking-wider mb-1.5">
                    // HEADER: SUBJECT_LINE
                  </label>
                  <input
                    type="text"
                    id="contact-subject"
                    required
                    placeholder="e.g. Collaboration Proposal / Job Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-black/60 border border-cyan-500/20 text-xs sm:text-sm font-mono text-cyan-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-[10px] text-cyan-400/80 uppercase tracking-wider mb-1.5">
                    // PAYLOAD: TRANSMISSION_BODY
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    placeholder="Enter message text for operator review..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-black/60 border border-cyan-500/20 text-xs sm:text-sm font-mono text-cyan-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-widest text-black bg-cyan-400 hover:bg-cyan-300 font-bold hud-cut-sm shadow-lg shadow-cyan-400/20 transition-all hover:gap-3"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>[ TRANSMIT // DISPATCH_PACKET ]</span>
                </button>

                {formSubmitted && (
                  <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 text-[11px] font-mono text-emerald-400 text-center">
                    PACKET PREPARED // Opening default mail client addressed to {portfolioData.personal.email}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
