"use client";

import React from "react";
import { MdInfo } from "react-icons/md";
import { FiWind } from "react-icons/fi";
import { FaThermometerHalf } from "react-icons/fa";

interface MetricGaugesGridProps {
  windSpeedMph: number;
  windDeg: number;
  feelsLike: number;
  visibilityKm: number;
  precipitationMm: number;
}

function ArcGauge({
  ratio,
  gradientId,
  fromColor,
  toColor,
  children,
}: {
  ratio: number;
  gradientId: string;
  fromColor: string;
  toColor: string;
  children: React.ReactNode;
}) {
  const clamped = Math.min(Math.max(ratio, 0.08), 1);
  const r = 22;
  const c = 2 * Math.PI * r;
  const arcLen = c * 0.78;
  const offset = arcLen * (1 - clamped);

  return (
    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
      <svg className="h-14 w-14 rotate-[130deg]" viewBox="0 0 56 56">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={fromColor} />
            <stop offset="100%" stopColor={toColor} />
          </linearGradient>
        </defs>
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="4.5"
          strokeDasharray={`${arcLen} ${c}`}
          strokeLinecap="round"
        />
        <circle
          cx="28"
          cy="28"
          r={r}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="4.5"
          strokeDasharray={`${arcLen} ${c}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}

export default function MetricGaugesGrid({
  windSpeedMph,
  windDeg,
  feelsLike,
  visibilityKm,
  precipitationMm,
}: MetricGaugesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* 1. Wind Speed */}
      <div className="glass-card glass-card-hover flex items-center justify-between rounded-2xl p-4">
        <div className="flex h-full flex-col justify-between gap-4">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-200">
            <span>Wind Speed</span>
            <MdInfo
              className="text-sm text-white/80"
              title="Sustained wind speed & direction"
            />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-white tabular-nums">
              {windSpeedMph.toFixed(1)}
            </span>
            <span className="text-xs font-medium text-slate-300">mph</span>
          </div>
        </div>

        {/* Compass Dial */}
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
          {/* Outer dashed ring */}
          <svg className="h-16 w-16" viewBox="0 0 64 64">
            <circle
              cx="32"
              cy="32"
              r="24"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2"
              strokeDasharray="3 3"
            />
          </svg>
          {/* Cardinal labels */}
          <span className="absolute top-0 text-[9px] font-bold text-rose-400">
            N
          </span>
          <span className="absolute right-0.5 text-[9px] font-semibold text-slate-300">
            E
          </span>
          <span className="absolute bottom-0 text-[9px] font-semibold text-slate-300">
            S
          </span>
          <span className="absolute left-0.5 text-[9px] font-semibold text-slate-300">
            W
          </span>

          {/* Rotating Direction Arrow */}
          <div
            className="absolute inset-0 flex items-center justify-center transition-transform duration-500"
            style={{ transform: `rotate(${windDeg}deg)` }}
          >
            <div className="relative h-11 w-11">
              <svg viewBox="0 0 44 44" className="h-full w-full">
                <path
                  d="M22 3L25.5 11H18.5L22 3Z"
                  fill="#F8FAFC"
                />
                <circle
                  cx="22"
                  cy="38"
                  r="2.2"
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>

          {/* Center blue wind badge */}
          <div className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 shadow-md">
            <FiWind className="text-xs text-white" />
          </div>
        </div>
      </div>

      {/* 2. Feels like */}
      <div className="glass-card glass-card-hover flex items-center justify-between rounded-2xl p-4">
        <div className="flex h-full flex-col justify-between gap-4">
          <span className="text-xs font-medium text-slate-200">
            Feels like
          </span>
          <span className="text-2xl font-semibold text-white tabular-nums">
            {feelsLike}°
          </span>
        </div>

        <ArcGauge
          ratio={(feelsLike + 5) / 45}
          gradientId="feelsGrad"
          fromColor="#22D3EE"
          toColor="#EF4444"
        >
          <FaThermometerHalf className="text-lg text-orange-400" />
        </ArcGauge>
      </div>

      {/* 3. Visibility */}
      <div className="glass-card glass-card-hover flex items-center justify-between rounded-2xl p-4">
        <div className="flex h-full flex-col justify-between gap-4">
          <span className="text-xs font-medium text-slate-200">
            Visibility
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-white tabular-nums">
              {visibilityKm.toFixed(1)}
            </span>
            <span className="text-xs font-medium text-slate-300">km</span>
          </div>
        </div>

        <ArcGauge
          ratio={visibilityKm / 12}
          gradientId="visGrad"
          fromColor="#14B8A6"
          toColor="#34D399"
        >
          <div className="flex flex-col items-center gap-1">
            <span className="h-[2px] w-4 rounded-full bg-teal-300" />
            <span className="h-[2px] w-5 rounded-full bg-emerald-300" />
            <span className="h-[2px] w-3 rounded-full bg-teal-300/80" />
          </div>
        </ArcGauge>
      </div>

      {/* 4. Precipitation */}
      <div className="glass-card glass-card-hover flex items-center justify-between rounded-2xl p-4">
        <div className="flex h-full flex-col justify-between gap-4">
          <span className="text-xs font-medium text-slate-200">
            Precipitation
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-semibold text-white tabular-nums">
              {precipitationMm.toFixed(1)}
            </span>
            <span className="text-xs font-medium text-slate-300">mm</span>
          </div>
        </div>

        <ArcGauge
          ratio={Math.max(precipitationMm / 2, 0.45)}
          gradientId="precipGrad"
          fromColor="#38BDF8"
          toColor="#0EA5E9"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            className="text-sky-400"
          >
            <path
              d="M12 3C12 3 6 10.2 6 14.5C6 17.8 8.7 20.5 12 20.5C15.3 20.5 18 17.8 18 14.5C18 10.2 12 3 12 3Z"
              fill="currentColor"
            />
            <circle cx="10" cy="14" r="1.1" fill="#E0F2FE" />
            <circle cx="13.5" cy="12" r="0.9" fill="#E0F2FE" />
          </svg>
        </ArcGauge>
      </div>
    </div>
  );
}
