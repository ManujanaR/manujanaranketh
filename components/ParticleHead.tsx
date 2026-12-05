"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { Palette, RefreshCw } from "lucide-react";

export default function ParticleHead() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [colorMode, setColorMode] = useState<"cyber" | "sketch">("cyber");
  const [isFlowing, setIsFlowing] = useState(true);

  const colorModeRef = useRef<"cyber" | "sketch">("cyber");
  const triggerReflowRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    colorModeRef.current = colorMode;
  }, [colorMode]);

  const handleReflow = useCallback(() => {
    if (triggerReflowRef.current) {
      triggerReflowRef.current();
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isVisible = true;
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(container);

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 450;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 15);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 2. Soft Glowing Radial Sprite
    const createParticleTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;

      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(0.22, "rgba(147, 197, 253, 0.95)");
      gradient.addColorStop(0.55, "rgba(56, 189, 248, 0.45)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);

      return new THREE.CanvasTexture(canvas);
    };

    const particleTexture = createParticleTexture();

    // 3. Load Sketch Image & Extract Stroke Coordinates
    const img = new Image();
    img.src = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/avatar.jpg`;
    img.crossOrigin = "anonymous";

    let particleSystem: THREE.Points | null = null;
    let homePositions: Float32Array;
    let currentPositions: Float32Array;
    let spawnPositions: Float32Array;
    let flowOffsets: Float32Array;
    let velocities: Float32Array;
    let cyberColors: Float32Array;
    let sketchColors: Float32Array;
    let geometry: THREE.BufferGeometry;

    let flowStartTime = performance.now();
    let flowPhase: "flowing" | "assembled" = "flowing";

    triggerReflowRef.current = () => {
      flowStartTime = performance.now();
      flowPhase = "flowing";
      setIsFlowing(true);

      // Re-randomize spawn positions into an active swirl vortex
      if (spawnPositions) {
        const count = spawnPositions.length / 3;
        for (let i = 0; i < count; i++) {
          const theta = Math.random() * Math.PI * 2;
          const radius = 6.0 + Math.random() * 8.0;
          spawnPositions[i * 3] = Math.cos(theta) * radius;
          spawnPositions[i * 3 + 1] = (Math.random() - 0.5) * 14.0;
          spawnPositions[i * 3 + 2] = Math.sin(theta) * radius + (Math.random() - 0.5) * 6;
        }
      }
    };

    img.onload = () => {
      const sampleCanvas = document.createElement("canvas");
      const sampleSize = 115;
      sampleCanvas.width = sampleSize;
      sampleCanvas.height = sampleSize;
      const ctx = sampleCanvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
      const imgData = ctx.getImageData(0, 0, sampleSize, sampleSize).data;

      const homePts: THREE.Vector3[] = [];
      const spawnPts: THREE.Vector3[] = [];
      const delays: number[] = [];
      const cyberCols: number[] = [];
      const sketchCols: number[] = [];

      for (let y = 0; y < sampleSize; y++) {
        for (let x = 0; x < sampleSize; x++) {
          const idx = (y * sampleSize + x) * 4;
          const r = imgData[idx] / 255;
          const g = imgData[idx + 1] / 255;
          const b = imgData[idx + 2] / 255;

          // Luminance (light paper vs dark graphite strokes)
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const strokeIntensity = 1.0 - lum;

          // Filter out light background paper; keep dark sketch strokes
          if (strokeIntensity < 0.24) continue;

          // Normalized coordinates (-1 to 1) centered
          const nx = (x / sampleSize) * 2 - 1;
          const ny = -((y / sampleSize) * 2 - 1);

          // Anatomical 3D depth curvature
          const distSq = (nx * 0.95) ** 2 + (ny * 0.85) ** 2;
          let z = Math.sqrt(Math.max(0, 1 - distSq)) * 2.5;

          // Feature Specific Depth Adjustments
          // A. Sunglasses (prominent front layer)
          const isSunglasses = ny > -0.15 && ny < 0.22 && nx > -0.75 && nx < 0.25;
          if (isSunglasses && strokeIntensity > 0.4) {
            z += 0.55; // Pushes sunglasses out in front of eyes
          }

          // B. Curly Hair Volume (top, sides, and back curls)
          const isHair = ny > 0.12 || (nx > 0.18 && ny > -0.15);
          if (isHair && strokeIntensity > 0.3) {
            // Spiral organic curl depth
            const curlNoise = Math.sin(nx * 14) * Math.cos(ny * 14) * 0.38;
            z += curlNoise + (Math.random() - 0.5) * 0.25;
          }

          // C. Nose & Cheeks
          if (nx > -0.45 && nx < 0.0 && ny > -0.25 && ny < 0.1) {
            z += 0.45 * (1 - Math.abs(nx + 0.22) / 0.25);
          }

          // D. Beard & Jawline
          const isBeard = ny < -0.15 && strokeIntensity > 0.3;
          if (isBeard) {
            z += 0.15 + (Math.random() - 0.5) * 0.12;
          }

          // World Target Coordinates
          const worldX = nx * 4.6 + 0.3; // slight center offset
          const worldY = ny * 4.6 + 0.2;
          const worldZ = z - 0.6;

          homePts.push(new THREE.Vector3(worldX, worldY, worldZ));

          // Vortex Spawn Positions (flowing in from outer space)
          const theta = Math.random() * Math.PI * 2;
          const radius = 7.0 + Math.random() * 8.0;
          const spawnX = Math.cos(theta) * radius;
          const spawnY = (Math.random() - 0.5) * 14.0;
          const spawnZ = Math.sin(theta) * radius + (Math.random() - 0.5) * 6;
          spawnPts.push(new THREE.Vector3(spawnX, spawnY, spawnZ));

          // Random flow delay (0.0 to 1.0s) for fluid stream effect
          delays.push(Math.random() * 0.9);

          // Colors
          // 1. Cyber Hologram Theme
          if (isSunglasses && strokeIntensity > 0.5) {
            // Sunglasses frames: glowing electric cyan rim
            cyberCols.push(0.2, 0.9, 1.0);
          } else if (isHair) {
            // Curls: Electric indigo to violet with luminous cyan tips
            const curlHue = Math.random();
            if (curlHue > 0.5) {
              cyberCols.push(0.5, 0.4, 0.98); // Electric indigo
            } else {
              cyberCols.push(0.18, 0.75, 0.98); // Vivid cyan
            }
          } else {
            // Face & Beard: Clean silver-cyan gradient
            const t = (ny + 1) / 2;
            cyberCols.push(
              0.25 + strokeIntensity * 0.3,
              0.65 + t * 0.3,
              0.95
            );
          }

          // 2. Graphite Pencil Sketch Theme (Silver luminescence)
          const val = 0.5 + strokeIntensity * 0.5;
          sketchCols.push(val * 0.85, val * 0.92, val);
        }
      }

      // Add ambient swirling dust
      const ambientCount = 250;
      for (let i = 0; i < ambientCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const radius = 5.5 + Math.random() * 3.5;

        const ax = radius * Math.sin(phi) * Math.cos(theta);
        const ay = radius * Math.cos(phi);
        const az = radius * Math.sin(phi) * Math.sin(theta);

        homePts.push(new THREE.Vector3(ax, ay, az));
        spawnPts.push(new THREE.Vector3(ax * 2, ay * 2, az * 2));
        delays.push(Math.random() * 0.5);

        cyberCols.push(0.3, 0.85, 1.0);
        sketchCols.push(0.8, 0.85, 0.95);
      }

      const count = homePts.length;
      homePositions = new Float32Array(count * 3);
      currentPositions = new Float32Array(count * 3);
      spawnPositions = new Float32Array(count * 3);
      flowOffsets = new Float32Array(delays);
      velocities = new Float32Array(count * 3);
      cyberColors = new Float32Array(cyberCols);
      sketchColors = new Float32Array(sketchCols);

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        homePositions[i3] = homePts[i].x;
        homePositions[i3 + 1] = homePts[i].y;
        homePositions[i3 + 2] = homePts[i].z;

        spawnPositions[i3] = spawnPts[i].x;
        spawnPositions[i3 + 1] = spawnPts[i].y;
        spawnPositions[i3 + 2] = spawnPts[i].z;

        currentPositions[i3] = spawnPts[i].x;
        currentPositions[i3 + 1] = spawnPts[i].y;
        currentPositions[i3 + 2] = spawnPts[i].z;
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(currentPositions, 3));
      geometry.setAttribute(
        "color",
        new THREE.BufferAttribute(
          colorModeRef.current === "cyber" ? cyberColors : sketchColors,
          3
        )
      );

      const material = new THREE.PointsMaterial({
        size: 0.13,
        map: particleTexture || undefined,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      particleSystem = new THREE.Points(geometry, material);
      scene.add(particleSystem);
      if (reducedMotion) {
        currentPositions.set(homePositions);
        geometry.attributes.position.needsUpdate = true;
        renderer.render(scene, camera);
      }
      setIsLoaded(true);
    };

    // 4. Stable Orientation & Hover Particle Flow
    let mouseWorldX = 999;
    let mouseWorldY = 999;

    const handlePointerMove = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);

      mouseWorldX = nx * 5.0;
      mouseWorldY = ny * 5.0;
    };

    const handlePointerLeave = () => {
      mouseWorldX = 999;
      mouseWorldY = 999;
    };

    const onMouseMove = (e: MouseEvent) => {
      handlePointerMove(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", handlePointerLeave);
    container.addEventListener("touchmove", onTouchMove, { passive: true });
    container.addEventListener("touchend", handlePointerLeave);

    // 5. Automatic Flow Assembly & Dynamic Wave Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible || reducedMotion) return;
      const elapsedTime = clock.getElapsedTime();
      const now = performance.now();
      const flowElapsed = (now - flowStartTime) / 1000; // seconds

      if (particleSystem) {
        // Head orientation remains completely stable (no cursor rotation)
        particleSystem.rotation.set(0, 0, 0);
        particleSystem.position.set(0, 0, 0);

        const posAttr = geometry.attributes.position as THREE.BufferAttribute;
        const positions = posAttr.array as Float32Array;
        const count = positions.length / 3;

        let allAssembled = true;

        for (let i = 0; i < count; i++) {
          const i3 = i * 3;
          const hX = homePositions[i3];
          const hY = homePositions[i3 + 1];
          const hZ = homePositions[i3 + 2];

          const sX = spawnPositions[i3];
          const sY = spawnPositions[i3 + 1];
          const sZ = spawnPositions[i3 + 2];

          const delay = flowOffsets[i];

          // 1. Automatic Flow Progress (0 to 1 with cubic ease-out)
          const particleTime = flowElapsed - delay;
          const flowDuration = 1.8;

          if (particleTime < flowDuration) {
            allAssembled = false;
            const t = Math.max(0, particleTime / flowDuration);
            // Ease out cubic
            const ease = 1 - Math.pow(1 - t, 3);

            // Flow vortex wave along the flight path
            const spiralAngle = (1 - ease) * Math.PI * 3 + i;
            const spiralRadius = (1 - ease) * 2.2;
            const vortexX = Math.cos(spiralAngle) * spiralRadius;
            const vortexY = Math.sin(spiralAngle) * spiralRadius;

            positions[i3] = sX + (hX - sX) * ease + vortexX;
            positions[i3 + 1] = sY + (hY - sY) * ease + vortexY;
            positions[i3 + 2] = sZ + (hZ - sZ) * ease;
          } else {
            // 2. Fully Assembled State with Living Flow Wave & Repulsion
            let px = positions[i3];
            let py = positions[i3 + 1];
            let pz = positions[i3 + 2];

            // Harmonic Living Wave (subtle energy rippling through curls & sunglasses)
            const waveX = Math.sin(elapsedTime * 2.0 + hY * 2.5) * 0.04;
            const waveY = Math.cos(elapsedTime * 2.0 + hX * 2.5) * 0.04;
            const waveZ = Math.sin(elapsedTime * 2.5 + hX + hY) * 0.05;

            const targetHomeX = hX + waveX;
            const targetHomeY = hY + waveY;
            const targetHomeZ = hZ + waveZ;

            // Interactive Cursor Repulsion
            const dx = px - mouseWorldX;
            const dy = py - mouseWorldY;
            const distSq = dx * dx + dy * dy;

            if (distSq < 2.0 && distSq > 0.01) {
              const force = (1 - distSq / 2.0) * 0.09;
              velocities[i3] += dx * force;
              velocities[i3 + 1] += dy * force;
              velocities[i3 + 2] += force * 0.6;
            }

            // Spring back into place
            velocities[i3] += (targetHomeX - px) * 0.08;
            velocities[i3 + 1] += (targetHomeY - py) * 0.08;
            velocities[i3 + 2] += (targetHomeZ - pz) * 0.08;

            // Damping
            velocities[i3] *= 0.85;
            velocities[i3 + 1] *= 0.85;
            velocities[i3 + 2] *= 0.85;

            positions[i3] += velocities[i3];
            positions[i3 + 1] += velocities[i3 + 1];
            positions[i3 + 2] += velocities[i3 + 2];
          }
        }

        if (allAssembled && flowPhase === "flowing") {
          flowPhase = "assembled";
          setIsFlowing(false);
        }

        posAttr.needsUpdate = true;

        // Color Mode Updates
        const colorAttr = geometry.attributes.color as THREE.BufferAttribute;
        const activeColors =
          colorModeRef.current === "cyber" ? cyberColors : sketchColors;
        if (colorAttr.array !== activeColors) {
          colorAttr.copyArray(activeColors);
          colorAttr.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // 6. Responsive Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 360;
      const newHeight = container.clientHeight || 450;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    // 7. Cleanup
    return () => {
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", handlePointerLeave);
      container.removeEventListener("touchmove", onTouchMove);
      container.removeEventListener("touchend", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);

      if (geometry) geometry.dispose();
      if (particleTexture) particleTexture.dispose();
      renderer.dispose();

      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] flex items-center justify-center select-none">
      {/* Background Ambient Glow */}
      <div className="absolute w-72 h-72 sm:w-84 sm:h-84 bg-gradient-to-tr from-indigo-500/25 via-cyan-500/20 to-transparent blur-[100px] rounded-full pointer-events-none" />

      {/* Cyber Decorative Orbit Rings */}
      <div className="absolute w-64 h-64 sm:w-72 sm:h-72 border border-indigo-500/15 rounded-full animate-[spin_45s_linear_infinite] pointer-events-none" />
      <div className="absolute w-72 h-72 sm:w-88 sm:h-88 border border-dashed border-cyan-500/15 rounded-full animate-[spin_60s_linear_infinite_reverse] pointer-events-none" />

      {/* Interactive 3D Canvas */}
      <div
        ref={containerRef}
        className={`w-full h-full transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        title="3D Particle Flow Art"
      />

      {/* Interactive Control Pill (Flow Status + Re-Flow Trigger + Mode Switcher) */}
      <div className="absolute bottom-1 sm:bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        <div className="px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-[11px] text-slate-300 font-mono backdrop-blur-md flex items-center gap-2.5 shadow-xl whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          <span className="hidden sm:inline">
            {isFlowing ? "Particles Streaming & Assembling..." : "Stable 3D Particle Art • Flow & Settle"}
          </span>
          <span className="sm:hidden">
            {isFlowing ? "Streaming..." : "Particle Art"}
          </span>

          <span className="w-px h-3 bg-slate-700 mx-0.5" />

          {/* Re-Flow Button */}
          <button
            onClick={handleReflow}
            className="flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 transition-all active:scale-95 font-sans"
            title="Trigger automatic particle flow stream"
          >
            <RefreshCw className={`w-2.5 h-2.5 ${isFlowing ? "animate-spin" : ""}`} />
            <span>Re-Flow</span>
          </button>

          {/* Color Mode Toggle */}
          <button
            onClick={() =>
              setColorMode((prev) => (prev === "cyber" ? "sketch" : "cyber"))
            }
            className="flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full bg-indigo-950/80 hover:bg-indigo-900 text-indigo-300 border border-indigo-700/50 transition-colors font-sans"
            title="Switch particle theme"
          >
            <Palette className="w-2.5 h-2.5" />
            <span>{colorMode === "cyber" ? "Cyber" : "Sketch"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
