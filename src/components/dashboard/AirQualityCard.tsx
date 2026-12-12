"use client";

import React from "react";
import { MdInfo } from "react-icons/md";

export interface PollutantItem {
  label: string;
  value: number;
  level?: "good" | "moderate" | "poor";
}

interface AirQualityCardProps {
  aqiValue: number;
  status: string;
  description: string;
  pollutants: PollutantItem[];
}

export default function AirQualityCard({
  aqiValue,
  status,
  description,
  pollutants,
}: AirQualityCardProps) {
  const ratio = Math.min(Math.max(aqiValue / 150, 0.12), 1);
  const r = 30;
  const c = 2 * Math.PI * r;
  const arcLen = c * 0.78;
  const offset = arcLen * (1 - ratio);

  const getBarColor = (level?: "good" | "moderate" | "poor") => {
    if (level === "poor") return "bg-rose-400";
    if (level === "moderate") return "bg-amber-400";
    return "bg-emerald-400";
  };

  return (
    <div className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-5">
      {/* Header */}
      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-200">
        <span>Air Quality Index</span>
        <MdInfo
          className="text-sm text-white/85"
          title="Live air quality & pollutant concentrations"
        />
      </div>

      {/* Middle: Gauge + Status Description */}
      <div className="my-4 flex items-center gap-4">
        {/* AQI Circular Gauge */}
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">
          <svg className="h-20 w-20 rotate-[130deg]" viewBox="0 0 72 72">
            <circle
              cx="36"
              cy="36"
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="5.5"
              strokeDasharray={`${arcLen} ${c}`}
              strokeLinecap="round"
            />
            <circle
              cx="36"
              cy="36"
              r={r}
              fill="none"
              stroke="#10B981"
              strokeWidth="5.5"
              strokeDasharray={`${arcLen} ${c}`}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
            <span className="text-xl font-semibold text-white tabular-nums">
              {aqiValue}
            </span>
            <span className="text-[10px] font-medium text-slate-300">AQI</span>
          </div>
        </div>

        {/* Status text */}
        <div className="flex flex-col gap-1">
          <span className="text-base font-semibold text-white">{status}</span>
          <p className="text-xs leading-relaxed text-slate-300/90">
            {description}
          </p>
        </div>
      </div>

      {/* Bottom: 6 Pollutants */}
      <div className="grid grid-cols-6 gap-2 pt-1 text-center">
        {pollutants.map((p) => (
          <div key={p.label} className="flex flex-col items-center gap-1">
            <span className="text-xs font-semibold text-white tabular-nums">
              {Math.round(p.value)}
            </span>
            <span
              className={`h-1 w-6 rounded-full ${getBarColor(p.level)}`}
            />
            <span className="text-[10px] font-medium text-slate-300/85">
              {p.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
