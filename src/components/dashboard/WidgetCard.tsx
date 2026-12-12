"use client";

import React, { useEffect, useState } from "react";
import { MdChevronRight, MdLocationOn } from "react-icons/md";

interface WidgetCardProps {
  cityName: string;
  countryCode?: string;
  temp: number;
  condition: string;
  timezoneOffsetSeconds?: number;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function getOrdinal(n: number) {
  if (n > 3 && n < 21) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

function formatUtcOffset(offsetSeconds?: number) {
  if (typeof offsetSeconds !== "number") return "Local";
  const sign = offsetSeconds >= 0 ? "+" : "-";
  const abs = Math.abs(offsetSeconds);
  const h = Math.floor(abs / 3600);
  const m = Math.floor((abs % 3600) / 60);
  return m > 0
    ? `UTC${sign}${h}:${String(m).padStart(2, "0")}`
    : `UTC${sign}${h}`;
}

function useLocationClock(timezoneOffsetSeconds?: number) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  if (typeof timezoneOffsetSeconds === "number") {
    const shifted = new Date(nowMs + timezoneOffsetSeconds * 1000);
    const hours = String(shifted.getUTCHours()).padStart(2, "0");
    const minutes = String(shifted.getUTCMinutes()).padStart(2, "0");
    const dayName = WEEKDAYS[shifted.getUTCDay()];
    const monthName = MONTHS[shifted.getUTCMonth()];
    const dateOrd = getOrdinal(shifted.getUTCDate());
    return {
      hours,
      minutes,
      dateLabel: `${dayName} ${monthName} ${dateOrd}`,
      utcLabel: formatUtcOffset(timezoneOffsetSeconds),
    };
  }

  const local = new Date(nowMs);
  return {
    hours: String(local.getHours()).padStart(2, "0"),
    minutes: String(local.getMinutes()).padStart(2, "0"),
    dateLabel: `${WEEKDAYS[local.getDay()]} ${MONTHS[local.getMonth()]} ${getOrdinal(local.getDate())}`,
    utcLabel: "Local",
  };
}

export default function WidgetCard({
  cityName,
  countryCode,
  temp,
  condition,
  timezoneOffsetSeconds,
}: WidgetCardProps) {
  const [activeWidget, setActiveWidget] = useState<"night" | "day">("night");
  const { hours, minutes, dateLabel, utcLabel } = useLocationClock(
    timezoneOffsetSeconds
  );

  const displayLocation = countryCode ? `${cityName}, ${countryCode}` : cityName;

  return (
    <div className="glass-card glass-card-hover flex flex-1 flex-col justify-between rounded-2xl p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">Widget</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-sky-200">
            Live Local Time
          </span>
        </div>
        <button
          type="button"
          onClick={() =>
            setActiveWidget((prev) => (prev === "night" ? "day" : "night"))
          }
          className="flex items-center gap-0.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
        >
          <span>More</span>
          <MdChevronRight className="text-base" />
        </button>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
        {/* 1st Widget: Dark Night Flip Clock + Location Time + Moon */}
        <div
          onClick={() => setActiveWidget("night")}
          className={`relative flex min-h-[195px] flex-col justify-between overflow-hidden rounded-2xl border p-4 cursor-pointer transition-all ${
            activeWidget === "night"
              ? "border-sky-300/60 ring-2 ring-sky-300/25 shadow-lg"
              : "border-white/10 opacity-90 hover:opacity-100"
          }`}
          style={{
            background:
              "radial-gradient(circle at 80% 24%, rgba(251, 191, 36, 0.25), transparent 48%), linear-gradient(160deg, #171a33 0%, #272238 55%, #483847 100%)",
          }}
        >
          {/* Stars */}
          <div className="pointer-events-none absolute inset-0 opacity-70">
            <span className="absolute left-4 top-3 h-1 w-1 rounded-full bg-white" />
            <span className="absolute left-16 top-5 h-0.5 w-0.5 rounded-full bg-white" />
            <span className="absolute right-10 top-4 h-1 w-1 rounded-full bg-amber-100" />
            <span className="absolute left-28 top-10 h-0.5 w-0.5 rounded-full bg-white" />
            <span className="absolute right-20 top-14 h-0.5 w-0.5 rounded-full bg-sky-100" />
          </div>

          {/* Flip Clock + Timezone Badge */}
          <div className="relative z-10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-white/95 text-2xl font-bold tracking-tight text-slate-800 shadow-md tabular-nums">
                {hours}
                <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-slate-300/60" />
              </div>
              <div className="relative flex h-12 w-12 items-center justify-center rounded-lg bg-white/95 text-2xl font-bold tracking-tight text-slate-800 shadow-md tabular-nums">
                {minutes}
                <span className="pointer-events-none absolute inset-x-0 top-1/2 h-[1px] bg-slate-300/60" />
              </div>
            </div>
            <span className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-amber-200 backdrop-blur-sm">
              {utcLabel}
            </span>
          </div>

          {/* Glowing Moon */}
          <div className="pointer-events-none absolute right-5 top-12 h-11 w-11 rounded-full bg-gradient-to-br from-amber-100 via-amber-200 to-amber-400 shadow-[0_0_24px_rgba(251,191,36,0.7)]" />

          {/* Bottom Location & Weather Info */}
          <div className="relative z-10 mt-6 flex items-end justify-between text-white/95">
            <div className="min-w-0 leading-snug">
              <p className="flex items-center gap-1 text-xs font-semibold truncate">
                <MdLocationOn className="shrink-0 text-sky-300" />
                <span className="truncate">{displayLocation}</span>
              </p>
              <p className="mt-0.5 text-[11px] text-white/70">{dateLabel}</p>
              <p className="mt-0.5 text-[11px] font-medium capitalize text-amber-200 truncate">
                {condition}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-xl font-bold leading-none tabular-nums">
                {temp}°
              </p>
              <div className="mt-1.5 flex justify-end gap-1.5 text-[10px] text-white/75">
                <span>☀</span>
                <span>☁</span>
                <span>☂</span>
              </div>
            </div>
          </div>
        </div>

        {/* 2nd Widget: Bright Sunny Coastal Illustration */}
        <div
          onClick={() => setActiveWidget("day")}
          className={`relative flex min-h-[195px] flex-col justify-between overflow-hidden rounded-2xl border p-4 cursor-pointer transition-all ${
            activeWidget === "day"
              ? "border-sky-300/70 ring-2 ring-sky-300/35 shadow-lg"
              : "border-white/15 opacity-95 hover:opacity-100"
          }`}
          style={{
            background:
              "linear-gradient(135deg, #fef9c3 0%, #e0f2fe 45%, #bae6fd 100%)",
          }}
        >
          {/* Decorative coastal waves at bottom right */}
          <svg
            viewBox="0 0 140 80"
            className="pointer-events-none absolute bottom-0 right-0 h-24 w-32 opacity-90"
            preserveAspectRatio="none"
          >
            <path
              d="M0 60 Q 40 36, 80 52 T 140 36 L 140 80 L 0 80 Z"
              fill="#38BDF8"
            />
            <path
              d="M20 68 Q 60 48, 105 58 T 140 50 L 140 80 L 20 80 Z"
              fill="#0284C7"
            />
          </svg>

          <div className="relative z-10 flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 shadow-md" />
              <span className="text-xl font-bold text-slate-800 tabular-nums">
                {temp}°
              </span>
            </div>
            <div className="flex gap-1 text-[10px] font-bold text-white tabular-nums">
              <span className="rounded-md bg-blue-500/85 px-1.5 py-0.5 shadow-sm">
                {hours}
              </span>
              <span className="rounded-md bg-blue-500/85 px-1.5 py-0.5 shadow-sm">
                {minutes}
              </span>
            </div>
          </div>

          <div className="relative z-10 mt-2 text-slate-700">
            <p className="text-xs font-semibold capitalize truncate">
              {condition}
            </p>
            <p className="text-[11px] font-medium text-slate-600 truncate">
              {displayLocation}
            </p>
            <div className="mt-2 flex items-center gap-2.5 text-[10px] font-medium text-slate-600">
              <span>• {temp - 1}°</span>
              <span>• {temp}°</span>
              <span>• {temp + 1}°</span>
            </div>
          </div>

          <div className="relative z-10 mt-4 flex gap-3 text-[10px] font-semibold text-slate-700">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
          </div>
        </div>
      </div>
    </div>
  );
}
