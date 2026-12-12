"use client";

import React, { useState } from "react";
import {
  MdFullscreen,
  MdFullscreenExit,
  MdLayers,
  MdRefresh,
  MdAir,
} from "react-icons/md";

interface RadarCardProps {
  cityName: string;
  aqiValue: number;
}

export default function RadarCard({ cityName, aqiValue }: RadarCardProps) {
  const [layer, setLayer] = useState<"aqi" | "rain">("aqi");
  const [expanded, setExpanded] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);

  return (
    <div
      className={`glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-4 sm:p-5 transition-all ${
        expanded ? "ring-2 ring-sky-400/50" : ""
      }`}
    >
      {/* Header */}
      <div className="mb-2.5 flex items-center justify-between">
        <span className="text-xs font-medium text-slate-200">Radar</span>
        <span className="text-[10px] font-medium text-slate-300/80">
          {layer === "aqi" ? "AQI Overlay" : "Precipitation Layer"}
        </span>
      </div>

      {/* Map Viewport */}
      <div className="relative h-52 w-full overflow-hidden rounded-xl border border-white/10 bg-[#1e2d26]">
        {/* Top AQI / Radar Scale Bar */}
        <div className="relative z-20 flex items-center gap-2 bg-slate-900/70 px-3 py-1.5 backdrop-blur-sm">
          <span className="text-[10px] font-bold text-white">
            {layer === "aqi" ? "AQI" : "RAIN"}
          </span>
          <div className="flex flex-1 flex-col gap-0.5">
            <div className="flex justify-between text-[8px] font-medium text-slate-200 tabular-nums">
              <span>0</span>
              <span>50</span>
              <span>100</span>
              <span>150</span>
              <span>200</span>
              <span>300</span>
              <span>500</span>
            </div>
            <div
              className="h-1.5 w-full rounded-full"
              style={{
                background:
                  layer === "aqi"
                    ? "linear-gradient(90deg, #10b981 0%, #84cc16 20%, #eab308 38%, #f97316 55%, #ef4444 72%, #a855f7 88%, #7e22ce 100%)"
                    : "linear-gradient(90deg, #38bdf8 0%, #0284c7 35%, #6366f1 65%, #a855f7 85%, #ec4899 100%)",
              }}
            />
          </div>
        </div>

        {/* Stylized Heatmap / Terrain SVG */}
        <svg
          key={refreshTick}
          viewBox="0 0 400 220"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="heatCenter" cx="55%" cy="55%" r="48%">
              <stop
                offset="0%"
                stopColor={layer === "aqi" ? "#7e22ce" : "#1d4ed8"}
                stopOpacity="0.92"
              />
              <stop
                offset="40%"
                stopColor={layer === "aqi" ? "#ea580c" : "#0284c7"}
                stopOpacity="0.85"
              />
              <stop
                offset="75%"
                stopColor={layer === "aqi" ? "#eab308" : "#38bdf8"}
                stopOpacity="0.6"
              />
              <stop offset="100%" stopColor="#15803d" stopOpacity="0.4" />
            </radialGradient>
            <radialGradient id="heatLeft" cx="25%" cy="62%" r="35%">
              <stop
                offset="0%"
                stopColor={layer === "aqi" ? "#f97316" : "#0ea5e9"}
                stopOpacity="0.85"
              />
              <stop
                offset="65%"
                stopColor={layer === "aqi" ? "#84cc16" : "#22d3ee"}
                stopOpacity="0.55"
              />
              <stop offset="100%" stopColor="#166534" stopOpacity="0.2" />
            </radialGradient>
          </defs>

          {/* Base terrain */}
          <rect width="400" height="220" fill="#27462d" />

          {/* Terrain contour shapes */}
          <path
            d="M0 30 Q 120 10, 240 42 T 400 28 L 400 220 L 0 220 Z"
            fill="#365c32"
            opacity="0.7"
          />
          <path
            d="M0 135 Q 110 100, 230 140 T 400 120 L 400 220 L 0 220 Z"
            fill="#1f3b2c"
            opacity="0.65"
          />

          {/* Heat blobs */}
          <ellipse cx="220" cy="135" rx="160" ry="78" fill="url(#heatCenter)" />
          <ellipse cx="95" cy="145" rx="95" ry="58" fill="url(#heatLeft)" />

          {/* Subtle map grid/borders */}
          <path
            d="M 45 40 L 110 95 L 185 78 L 285 110 L 365 85"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* City Labels */}
          <g fill="#FFFFFF" fontSize="11" fontWeight="700" textAnchor="middle">
            <text x="195" y="96" className="drop-shadow">
              {cityName}
            </text>
            <text x="195" y="110" fontSize="12" fill="#FEF08A">
              {aqiValue}
            </text>

            <text x="302" y="155" className="drop-shadow">
              Sector B
            </text>
            <text x="302" y="169" fontSize="11" fill="#FDE047">
              142
            </text>

            <text x="148" y="182" className="drop-shadow">
              South Ridge
            </text>
            <text x="148" y="196" fontSize="11" fill="#BAE6FD">
              84
            </text>
          </g>
        </svg>

        {/* Right Floating Map Controls */}
        <div className="absolute right-2.5 top-11 z-20 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900/75 text-white/90 backdrop-blur-sm transition hover:bg-slate-800 cursor-pointer"
            title={expanded ? "Collapse radar" : "Expand radar"}
            aria-label="Toggle radar focus"
          >
            {expanded ? (
              <MdFullscreenExit className="text-base" />
            ) : (
              <MdFullscreen className="text-base" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setLayer((l) => (l === "aqi" ? "rain" : "aqi"))}
            className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900/75 text-white/90 backdrop-blur-sm transition hover:bg-slate-800 cursor-pointer"
            title="Switch radar overlay"
            aria-label="Switch radar overlay"
          >
            <MdAir className="text-sm" />
          </button>

          <button
            type="button"
            onClick={() => setLayer((l) => (l === "aqi" ? "rain" : "aqi"))}
            className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900/75 text-white/90 backdrop-blur-sm transition hover:bg-slate-800 cursor-pointer"
            title="Toggle layers"
            aria-label="Toggle layers"
          >
            <MdLayers className="text-sm" />
          </button>

          <button
            type="button"
            onClick={() => setRefreshTick((t) => t + 1)}
            className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-900/75 text-white/90 backdrop-blur-sm transition hover:bg-slate-800 cursor-pointer"
            title="Refresh radar"
            aria-label="Refresh radar"
          >
            <MdRefresh className="text-sm" />
          </button>
        </div>
      </div>
    </div>
  );
}
