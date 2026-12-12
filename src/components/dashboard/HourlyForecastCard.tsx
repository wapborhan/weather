"use client";

import React, { useState } from "react";
import { FaUmbrella } from "react-icons/fa";
import { FiWind } from "react-icons/fi";
import WeatherConditionIcon from "./WeatherConditionIcon";

export interface HourlyPoint {
  time: string;
  pop: number; // 0-100
  temp: number;
  feelsLike: number;
  windSpeed: number;
  condition: string;
}

interface HourlyForecastCardProps {
  items: HourlyPoint[];
}

export default function HourlyForecastCard({ items }: HourlyForecastCardProps) {
  const [selectedIndex, setSelectedIndex] = useState(2);
  const displayItems = items.slice(0, 6);

  // Compute SVG coordinates for Temperature (white solid) and Feels Like (yellow dashed)
  const allTemps = displayItems.flatMap((d) => [d.temp, d.feelsLike]);
  const minT = Math.min(...allTemps) - 2;
  const maxT = Math.max(...allTemps) + 2;
  const range = Math.max(maxT - minT, 4);

  const svgWidth = 600;
  const svgHeight = 64;
  const padY = 12;

  const getY = (val: number) =>
    svgHeight - padY - ((val - minT) / range) * (svgHeight - padY * 2);

  const tempCoords = displayItems.map((d, idx) => ({
    x: (idx + 0.5) * (svgWidth / displayItems.length),
    y: getY(d.temp),
  }));

  const feelsCoords = displayItems.map((d, idx) => ({
    x: (idx + 0.5) * (svgWidth / displayItems.length),
    y: getY(d.feelsLike),
  }));

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return "";
    let path = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const midX = (p0.x + p1.x) / 2;
      path += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return path;
  };

  const tempPath = buildSmoothPath(tempCoords);
  const feelsPath = buildSmoothPath(feelsCoords);

  return (
    <div className="glass-card glass-card-hover relative flex flex-col justify-between rounded-2xl px-4 py-4 sm:px-5">
      {/* 6-column top section + continuous vertical highlight */}
      <div className="relative">
        {/* Columns */}
        <div className="grid grid-cols-6 gap-1">
          {displayItems.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={item.time + idx}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group relative z-10 flex flex-col items-center rounded-xl py-2.5 transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                    : "hover:bg-white/6"
                }`}
              >
                <span className="text-xs font-medium text-slate-200">
                  {item.time}
                </span>

                {/* Rain chance */}
                <div className="mt-1.5 flex h-4 items-center gap-1 text-[11px] font-medium text-sky-300">
                  {item.pop > 15 ? (
                    <>
                      <FaUmbrella className="text-[10px] text-sky-300" />
                      <span>{item.pop}%</span>
                    </>
                  ) : (
                    <span className="opacity-0">-</span>
                  )}
                </div>

                {/* Temp */}
                <span className="mt-2 text-sm font-semibold text-white tabular-nums">
                  {item.temp}°
                </span>

                {/* Icon */}
                <div className="my-2.5">
                  <WeatherConditionIcon condition={item.condition} size={28} />
                </div>

                {/* Spacer for chart overlay */}
                <div className="h-14 w-full" />

                {/* Feels like temp */}
                <span className="mt-1 text-xs font-semibold text-amber-300 tabular-nums">
                  {item.feelsLike}°
                </span>

                {/* Wind speed */}
                <div className="mt-2 flex items-center gap-1 text-[11px] font-medium text-slate-200/90 tabular-nums">
                  <FiWind className="text-[11px] text-slate-300" />
                  <span>{item.windSpeed.toFixed(1)}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dual-line SVG Chart positioned in the spacer band */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[58px] z-20 h-14">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="h-full w-full overflow-visible"
            preserveAspectRatio="none"
          >
            {/* Dashed Yellow Feels Like Line */}
            <path
              d={feelsPath}
              fill="none"
              stroke="#FBBF24"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
            {/* Solid White Temperature Line */}
            <path
              d={tempPath}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Dots */}
            {feelsCoords.map((pt, i) => (
              <circle
                key={`f-${i}`}
                cx={pt.x}
                cy={pt.y}
                r="3.2"
                fill="#FBBF24"
              />
            ))}
            {tempCoords.map((pt, i) => (
              <circle
                key={`t-${i}`}
                cx={pt.x}
                cy={pt.y}
                r="3.2"
                fill="#FFFFFF"
              />
            ))}
          </svg>
        </div>
      </div>

      {/* Bottom Legend */}
      <div className="mt-2 flex items-center justify-end gap-4 pr-1 text-[11px] font-medium text-slate-200">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center">
            <span className="h-0.5 w-3.5 bg-white" />
            <span className="-ml-2 h-1.5 w-1.5 rounded-full bg-white" />
          </span>
          <span>Temperature</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center">
            <span className="w-4 border-t-2 border-dashed border-amber-400" />
          </span>
          <span>Feels like</span>
        </div>
      </div>
    </div>
  );
}
