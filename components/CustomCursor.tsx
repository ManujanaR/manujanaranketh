"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [isTouch, setIsTouch] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);

  const mousePos = useRef({ x: -100, y: -100 });
  const reticlePos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
      return;
    }
    setIsTouch(false);

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = Boolean(
          target.closest("a, button, input, textarea, select, [role='button'], .cursor-pointer")
        );
        setIsHovered(isInteractive);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);
    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);

    let animationFrameId: number;
    const updateCursor = () => {
      const ease = 0.2;
      reticlePos.current.x += (mousePos.current.x - reticlePos.current.x) * ease;
      reticlePos.current.y += (mousePos.current.y - reticlePos.current.y) * ease;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${reticlePos.current.x}px, ${reticlePos.current.y}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(updateCursor);
    };

    animationFrameId = requestAnimationFrame(updateCursor);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  if (isTouch) return null;

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 select-none ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Sci-Fi HUD Targeting Reticle */}
      <div
        ref={reticleRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-[width,height,border-color] duration-150 ease-out flex items-center justify-center ${
          isHovered
            ? "w-11 h-11 border border-cyan-400/80 shadow-[0_0_15px_rgba(0,240,255,0.4)] rotate-45"
            : isClicked
            ? "w-6 h-6 border border-amber-400 shadow-[0_0_12px_rgba(255,170,0,0.4)]"
            : "w-8 h-8 border border-cyan-400/30"
        }`}
      >
        {/* 4 Corner HUD Crosshair Ticks */}
        <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-cyan-400" />
        <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-cyan-400" />
        <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-cyan-400" />
        <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-cyan-400" />

        {isHovered && (
          <span className="absolute -top-4 text-[8px] font-mono tracking-widest text-cyan-400 uppercase -rotate-45">
            LOCK
          </span>
        )}
      </div>

      {/* Immediate Center Precision Crosshair Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 transition-colors duration-150 ${
          isHovered
            ? "w-1.5 h-1.5 bg-cyan-300 shadow-[0_0_8px_#00f0ff]"
            : isClicked
            ? "w-2 h-2 bg-amber-400 shadow-[0_0_10px_#ffaa00]"
            : "w-1.5 h-1.5 bg-cyan-400 shadow-[0_0_6px_#00f0ff]"
        }`}
      />
    </div>
  );
}
