"use client";

import React, { useEffect, useRef, useCallback } from "react";

export type AccentColor = "Cobalt" | "Emerald" | "Violet" | "Amber" | "Rose";

const ACCENT_COLORS: Record<AccentColor, { r: number; g: number; b: number }> = {
  Cobalt: { r: 37, g: 99, b: 235 }, // Prestige UI Cobalt
  Emerald: { r: 16, g: 185, b: 129 },
  Violet: { r: 139, g: 92, b: 246 },
  Amber: { r: 245, g: 158, b: 11 },
  Rose: { r: 244, g: 63, b: 94 },
};

interface Wave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  amplitude: number;
  decay: number;
}

interface GridPoint {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
}

export interface PressureGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  cellSize?: number;
  accent?: AccentColor;
  depth?: number;
  interactive?: boolean;
  ripples?: boolean;
  idle?: boolean;
  strokeColor?: string;
  fadeEdges?: boolean | "both" | "top" | "bottom";
  className?: string;
}

/**
 * Pressure Grid
 * A fine grid that behaves like a stretched membrane:
 * the pointer presses a dent and the lines slide into it,
 * cursor movement and clicks send waves rolling outward,
 * and the sheet springs back elastically.
 * Transparent, so it sits on any section.
 */
export function PressureGrid({
  children,
  cellSize = 24, // 24px fine grid
  accent = "Cobalt",
  depth = 1.0,
  interactive = true,
  ripples = true,
  idle = true,
  strokeColor = "rgba(0, 0, 0, 0.065)", // Clean subtle grid lines
  fadeEdges = false,
  className = "",
  ...props
}: PressureGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const mouseRef = useRef<{
    x: number;
    y: number;
    smoothX: number;
    smoothY: number;
    strength: number; // 0 when out, ramps to 1 when hovering
    active: boolean;
  }>({
    x: -9999,
    y: -9999,
    smoothX: -9999,
    smoothY: -9999,
    strength: 0,
    active: false,
  });

  const lastMoveWaveRef = useRef<{ x: number; y: number; time: number }>({
    x: -9999,
    y: -9999,
    time: 0,
  });

  const pointsRef = useRef<GridPoint[][]>([]);
  const wavesRef = useRef<Wave[]>([]);
  const animFrameRef = useRef<number | null>(null);
  const timeRef = useRef<number>(0);

  const accentRGB = ACCENT_COLORS[accent] || ACCENT_COLORS.Cobalt;

  // Initialize the stretched membrane grid vertices
  const initGrid = useCallback(
    (width: number, height: number) => {
      const cols = Math.ceil(width / cellSize) + 4;
      const rows = Math.ceil(height / cellSize) + 4;
      const startX = -cellSize * 1.5;
      const startY = -cellSize * 1.5;

      const points: GridPoint[][] = [];
      for (let r = 0; r < rows; r++) {
        const row: GridPoint[] = [];
        for (let c = 0; c < cols; c++) {
          const originX = startX + c * cellSize;
          const originY = startY + r * cellSize;
          row.push({
            x: originX,
            y: originY,
            originX,
            originY,
            vx: 0,
            vy: 0,
          });
        }
        points.push(row);
      }
      pointsRef.current = points;
    },
    [cellSize]
  );

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const handleResize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initGrid(width, height);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);
    handleResize();

    // High-frequency pointer event handling directly on container
    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const curX = e.clientX - rect.left;
      const curY = e.clientY - rect.top;

      mouseRef.current.x = curX;
      mouseRef.current.y = curY;
      mouseRef.current.active = true;

      // When cursor moves, also emit dynamic rolling waves across the grid
      if (ripples) {
        const last = lastMoveWaveRef.current;
        const distSinceLast = Math.hypot(curX - last.x, curY - last.y);
        const now = performance.now();

        // Spawn a rolling wave every ~36px of cursor travel or after 85ms of movement
        if (distSinceLast > 36 || (distSinceLast > 12 && now - last.time > 85)) {
          if (wavesRef.current.length >= 6) {
            wavesRef.current.shift();
          }
          wavesRef.current.push({
            x: curX,
            y: curY,
            radius: 4,
            maxRadius: Math.min(Math.max(rect.width, rect.height) * 0.8, 400),
            speed: 7.2,
            amplitude: 16 * depth,
            decay: 0.972,
          });
          lastMoveWaveRef.current = { x: curX, y: curY, time: now };
        }
      }
    };

    const handlePointerLeave = () => {
      mouseRef.current.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!ripples) return;
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (wavesRef.current.length >= 6) {
        wavesRef.current.shift();
      }
      wavesRef.current.push({
        x,
        y,
        radius: 0,
        maxRadius: Math.max(rect.width, rect.height) * 1.35,
        speed: 8.5,
        amplitude: 26 * depth,
        decay: 0.982,
      });
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    container.addEventListener("pointerdown", handlePointerDown, { passive: true });

    let lastTimestamp = performance.now();

    const render = (timestamp: number) => {
      const dt = Math.min((timestamp - lastTimestamp) / 1000, 0.05);
      lastTimestamp = timestamp;
      timeRef.current += dt;
      const time = timeRef.current;

      const width = container.clientWidth;
      const height = container.clientHeight;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const points = pointsRef.current;
      const waves = wavesRef.current;

      // Smooth mouse follow and strength ramp for fluid membrane deformation
      if (mouse.active) {
        if (mouse.smoothX === -9999) {
          mouse.smoothX = mouse.x;
          mouse.smoothY = mouse.y;
        } else {
          mouse.smoothX += (mouse.x - mouse.smoothX) * 0.18;
          mouse.smoothY += (mouse.y - mouse.smoothY) * 0.18;
        }
        mouse.strength += (1 - mouse.strength) * 0.16;
      } else {
        mouse.strength += (0 - mouse.strength) * 0.12;
      }

      // Stretched membrane physics parameters
      const dentRadius = 190 * depth; // Radius of depression
      const dentPullForce = 36 * depth * mouse.strength; // Lines sliding INTO the dent
      const spring = 0.18; // Sheet spring tension
      const damping = 0.78; // Elastic energy dissipation for snappy spring back

      // Propagate outward rolling click and cursor waves
      if (ripples) {
        for (let i = waves.length - 1; i >= 0; i--) {
          const w = waves[i];
          w.radius += w.speed;
          w.amplitude *= w.decay;
          if (w.radius > w.maxRadius || w.amplitude < 0.25) {
            waves.splice(i, 1);
          }
        }
      }

      const rows = points.length;
      const cols = rows > 0 ? points[0].length : 0;

      // 1. Physical displacement computation
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const pt = points[r][c];

          let targetX = pt.originX;
          let targetY = pt.originY;

          // A) Pointer presses a dent and the lines SLIDE INTO IT:
          // Pulls points toward pointer center like a gravity funnel on a stretched sheet
          if (interactive && mouse.strength > 0.005 && mouse.smoothX !== -9999) {
            const dx = mouse.smoothX - pt.originX;
            const dy = mouse.smoothY - pt.originY;
            const dist = Math.hypot(dx, dy);

            if (dist < dentRadius && dist > 0.001) {
              const norm = dist / dentRadius;
              // Bell curve suction: maximum inward pull midway into depression
              const inwardPull = Math.sin(norm * Math.PI) * Math.pow(1 - norm, 0.55) * dentPullForce;
              targetX += (dx / dist) * inwardPull;
              targetY += (dy / dist) * inwardPull;
            }
          }

          // B) Outward rolling waves on cursor movement and click
          if (ripples && waves.length > 0) {
            for (let i = 0; i < waves.length; i++) {
              const w = waves[i];
              const dx = pt.originX - w.x;
              const dy = pt.originY - w.y;
              const dist = Math.hypot(dx, dy);
              const waveFrontDist = dist - w.radius;
              const waveWidth = 55;

              if (Math.abs(waveFrontDist) < waveWidth) {
                const waveFactor = Math.sin((waveFrontDist / waveWidth) * Math.PI) * (1 - Math.abs(waveFrontDist) / waveWidth);
                const dirX = dist > 0.001 ? dx / dist : 0;
                const dirY = dist > 0.001 ? dy / dist : 0;
                targetX += dirX * w.amplitude * waveFactor;
                targetY += dirY * w.amplitude * waveFactor;
              }
            }
          }

          // C) Idle ambient breathing (stretched membrane undulating subtly)
          if (idle) {
            const ambientAmp = mouse.strength > 0.1 ? 0.3 : 0.85;
            const idleWaveX = Math.sin(time * 1.1 + pt.originX * 0.012 + pt.originY * 0.008) * ambientAmp * depth;
            const idleWaveY = Math.cos(time * 0.95 + pt.originY * 0.015) * ambientAmp * depth;
            targetX += idleWaveX;
            targetY += idleWaveY;
          }

          // D) Hooke's law spring force: sheet springs back
          const fx = (targetX - pt.x) * spring;
          const fy = (targetY - pt.y) * spring;

          pt.vx = (pt.vx + fx) * damping;
          pt.vy = (pt.vy + fy) * damping;

          pt.x += pt.vx;
          pt.y += pt.vy;
        }
      }

      // 2. Render Path Function (draws horizontal and vertical lines)
      const drawGridPaths = () => {
        // Horizontal lines
        for (let r = 0; r < rows; r++) {
          ctx.beginPath();
          for (let c = 0; c < cols; c++) {
            const pt = points[r][c];
            if (c === 0) {
              ctx.moveTo(pt.x, pt.y);
            } else {
              const prev = points[r][c - 1];
              const midX = (prev.x + pt.x) / 2;
              const midY = (prev.y + pt.y) / 2;
              ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
              if (c === cols - 1) {
                ctx.lineTo(pt.x, pt.y);
              }
            }
          }
          ctx.stroke();
        }

        // Vertical lines
        for (let c = 0; c < cols; c++) {
          ctx.beginPath();
          for (let r = 0; r < rows; r++) {
            const pt = points[r][c];
            if (r === 0) {
              ctx.moveTo(pt.x, pt.y);
            } else {
              const prev = points[r - 1][c];
              const midX = (prev.x + pt.x) / 2;
              const midY = (prev.y + pt.y) / 2;
              ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
              if (r === rows - 1) {
                ctx.lineTo(pt.x, pt.y);
              }
            }
          }
          ctx.stroke();
        }
      };

      // Pass 1: Draw base grid in clean light neutral stroke
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = strokeColor;
      drawGridPaths();

      // Pass 2: Pointer Dent Accent Glow (Smooth radial Cobalt overlay inside the dent)
      if (interactive && mouse.strength > 0.01 && mouse.smoothX !== -9999) {
        ctx.save();
        const radGrad = ctx.createRadialGradient(
          mouse.smoothX,
          mouse.smoothY,
          0,
          mouse.smoothX,
          mouse.smoothY,
          dentRadius
        );
        const alpha = 0.88 * mouse.strength;
        radGrad.addColorStop(0, `rgba(${accentRGB.r}, ${accentRGB.g}, ${accentRGB.b}, ${alpha * 0.85})`);
        radGrad.addColorStop(0.35, `rgba(${accentRGB.r}, ${accentRGB.g}, ${accentRGB.b}, ${alpha * 0.65})`);
        radGrad.addColorStop(0.7, `rgba(${accentRGB.r}, ${accentRGB.g}, ${accentRGB.b}, ${alpha * 0.25})`);
        radGrad.addColorStop(1, `rgba(${accentRGB.r}, ${accentRGB.g}, ${accentRGB.b}, 0)`);

        ctx.strokeStyle = radGrad;
        ctx.lineWidth = 1.35;
        drawGridPaths();
        ctx.restore();
      }

      // Pass 3: Ripple Accent Waves (Cobalt rings rolling outward)
      if (ripples && waves.length > 0) {
        for (let i = 0; i < waves.length; i++) {
          const w = waves[i];
          const innerR = Math.max(0, w.radius - 45);
          const outerR = w.radius + 45;
          const waveGrad = ctx.createRadialGradient(w.x, w.y, innerR, w.x, w.y, outerR);
          const waveAlpha = Math.min(w.amplitude / (22 * depth), 0.7);

          waveGrad.addColorStop(0, `rgba(${accentRGB.r}, ${accentRGB.g}, ${accentRGB.b}, 0)`);
          waveGrad.addColorStop(0.5, `rgba(${accentRGB.r}, ${accentRGB.g}, ${accentRGB.b}, ${waveAlpha})`);
          waveGrad.addColorStop(1, `rgba(${accentRGB.r}, ${accentRGB.g}, ${accentRGB.b}, 0)`);

          ctx.save();
          ctx.strokeStyle = waveGrad;
          ctx.lineWidth = 1.25;
          drawGridPaths();
          ctx.restore();
        }
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      resizeObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.removeEventListener("pointerdown", handlePointerDown);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [cellSize, accent, depth, interactive, ripples, idle, strokeColor, accentRGB, initGrid]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-transparent select-none touch-none ${className}`}
      {...props}
    >
      {/* Transparent Stretched Membrane Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 block h-full w-full"
      />
      {fadeEdges && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              fadeEdges === "top"
                ? "linear-gradient(to bottom, #ffffff 0%, rgba(255, 255, 255, 0) 24%)"
                : fadeEdges === "bottom"
                  ? "linear-gradient(to bottom, rgba(255, 255, 255, 0) 76%, #ffffff 100%)"
                  : "linear-gradient(to bottom, #ffffff 0%, rgba(255, 255, 255, 0) 22%, rgba(255, 255, 255, 0) 78%, #ffffff 100%)",
          }}
        />
      )}
      {/* Foreground Content */}
      <div className="relative z-10 w-full pointer-events-none">{children}</div>
    </div>
  );
}

export default PressureGrid;
