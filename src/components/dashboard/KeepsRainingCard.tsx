"use client";

import React from "react";

interface KeepsRainingCardProps {
  title?: string;
  /** Normalized rain intensity points (0 to 1) */
  points?: number[];
}

function RainDrop({
  x,
  y,
  opacity = 0.9,
  size = 1,
}: {
  x: number;
  y: number;
  opacity?: number;
  size?: number;
}) {
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${size})`}
      opacity={opacity}
      fill="#F1F5F9"
    >
      <path d="M0 -6C0 -6 -3.8 -1.2 -3.8 1.3C-3.8 3.4 -2.1 5 0 5C2.1 5 3.8 3.4 3.8 1.3C3.8 -1.2 0 -6 0 -6Z" />
    </g>
  );
}

export default function KeepsRainingCard({
  title = "Keeps raining",
  points = [0.28, 0.34, 0.2, 0.14, 0.24, 0.38, 0.22, 0.05],
}: KeepsRainingCardProps) {
  // Build smooth SVG path across width 320, height 120
  const width = 320;
  const height = 118;
  const stepX = width / (points.length - 1);

  const coords = points.map((val, idx) => ({
    x: idx * stepX,
    y: height - Math.max(0.03, Math.min(val, 0.95)) * (height * 0.72) - 4,
  }));

  let linePath = `M ${coords[0].x} ${coords[0].y}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i];
    const p1 = coords[i + 1];
    const midX = (p0.x + p1.x) / 2;
    linePath += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }

  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;

  // Decorative/data-driven raindrop markers matching the design
  const dropPositions = [
    { x: 24, y: 26, opacity: 0.95, size: 0.85 },
    { x: 52, y: 14, opacity: 0.95, size: 0.85 },
    { x: 82, y: 16, opacity: 0.95, size: 0.85 },
    { x: 96, y: 44, opacity: 0.55, size: 0.75 },
    { x: 126, y: 15, opacity: 0.95, size: 0.85 },
    { x: 180, y: 38, opacity: 0.85, size: 0.8 },
    { x: 194, y: 38, opacity: 0.85, size: 0.8 },
    { x: 54, y: 74, opacity: 0.45, size: 0.7 },
    { x: 132, y: 84, opacity: 0.35, size: 0.7 },
    { x: 198, y: 72, opacity: 0.45, size: 0.7 },
  ];

  return (
    <div className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5">
      <h2 className="mb-3 text-xs font-medium tracking-wide text-slate-200/90">
        {title}
      </h2>

      <div className="flex items-stretch gap-3">
        {/* Left Y-axis rain intensity icons */}
        <div className="flex flex-col justify-between py-2 text-white/90">
          {/* 3 drops (heavy) */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M7 5C7 5 4.5 8.5 4.5 10.2C4.5 11.6 5.6 12.7 7 12.7C8.4 12.7 9.5 11.6 9.5 10.2C9.5 8.5 7 5 7 5Z" />
            <path d="M16 4C16 4 13.5 7.5 13.5 9.2C13.5 10.6 14.6 11.7 16 11.7C17.4 11.7 18.5 10.6 18.5 9.2C18.5 7.5 16 4 16 4Z" />
            <path d="M11.5 12C11.5 12 9 15.5 9 17.2C9 18.6 10.1 19.7 11.5 19.7C12.9 19.7 14 18.6 14 17.2C14 15.5 11.5 12 11.5 12Z" />
          </svg>
          {/* 2 drops (moderate) */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.5 5.5C8.5 5.5 6 9 6 10.7C6 12.1 7.1 13.2 8.5 13.2C9.9 13.2 11 12.1 11 10.7C11 9 8.5 5.5 8.5 5.5Z" />
            <path d="M15.5 11C15.5 11 13 14.5 13 16.2C13 17.6 14.1 18.7 15.5 18.7C16.9 18.7 18 17.6 18 16.2C18 14.5 15.5 11 15.5 11Z" />
          </svg>
          {/* 1 drop (light) */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 6C12 6 8.5 11 8.5 13.5C8.5 15.4 10.1 17 12 17C13.9 17 15.5 15.4 15.5 13.5C15.5 11 12 6 12 6Z" />
          </svg>
        </div>

        {/* Chart Area */}
        <div className="relative flex-1">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-32 w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="rainAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255,255,255,0.48)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            <line
              x1="0"
              y1="14"
              x2={width}
              y2="14"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="48"
              x2={width}
              y2="48"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1="82"
              x2={width}
              y2="82"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1"
            />
            <line
              x1="0"
              y1={height - 2}
              x2={width}
              y2={height - 2}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />

            {/* Scattered rain drops */}
            {dropPositions.map((d, i) => (
              <RainDrop
                key={i}
                x={d.x}
                y={d.y}
                opacity={d.opacity}
                size={d.size}
              />
            ))}

            {/* Wave area + stroke */}
            <path d={areaPath} fill="url(#rainAreaGrad)" />
            <path
              d={linePath}
              fill="none"
              stroke="rgba(255,255,255,0.9)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
