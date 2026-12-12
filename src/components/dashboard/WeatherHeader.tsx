"use client";

import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import {
  MdMyLocation,
  MdSearch,
  MdClose,
  MdLocationOn,
  MdKeyboardArrowDown,
} from "react-icons/md";
import WeatherConditionIcon, { BrandWeatherLogo } from "./WeatherConditionIcon";

interface CitySuggestion {
  name: string;
  country: string;
  temp?: number;
}

interface WeatherHeaderProps {
  cityName: string;
  countryCode?: string;
  conditionLabel: string;
  conditionType: string;
  highTemp: number;
  lowTemp: number;
  pressure: number;
  onSearchCity: (city: string) => void;
  onUseCurrentLocation: () => void;
}

const POPULAR_CITIES: CitySuggestion[] = [
  { name: "London", country: "GB" },
  { name: "New York", country: "US" },
  { name: "Tokyo", country: "JP" },
  { name: "Sydney", country: "AU" },
  { name: "Dhaka", country: "BD" },
  { name: "Dubai", country: "AE" },
];

export default function WeatherHeader({
  cityName,
  countryCode,
  conditionLabel,
  conditionType,
  highTemp,
  lowTemp,
  pressure,
  onSearchCity,
  onUseCurrentLocation,
}: WeatherHeaderProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<CitySuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);

  // Map pressure (typically 970 - 1045 hPa) to arc progress (0..1)
  const clampedPressure = Math.min(Math.max(pressure, 970), 1045);
  const pressureRatio = (clampedPressure - 970) / (1045 - 970);
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const arcLength = circumference * 0.78;
  const dashOffset = arcLength * (1 - pressureRatio);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setIsSearching(true);
        const res = await axios.get(
          "https://api.openweathermap.org/data/2.5/find",
          {
            params: {
              q: trimmed,
              appid: process.env.NEXT_PUBLIC_WEATHER_KEY,
            },
          }
        );
        const list = (res.data?.list ?? []).slice(0, 5).map(
          (item: {
            name: string;
            sys?: { country?: string };
            main?: { temp?: number };
          }) => ({
            name: item.name,
            country: item.sys?.country ?? "",
            temp:
              typeof item.main?.temp === "number"
                ? Math.round(item.main.temp - 273.15)
                : undefined,
          })
        );
        setSuggestions(list);
      } catch {
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const selectCity = (city: string) => {
    if (!city.trim()) return;
    onSearchCity(city.trim());
    setQuery("");
    setSuggestions([]);
    setPickerOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      selectCity(query.trim());
    }
  };

  const displayLocation = countryCode ? `${cityName}, ${countryCode}` : cityName;

  return (
    <header className="relative z-30 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
      {/* Left Brand + Subtitle */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-3.5">
          <BrandWeatherLogo size={54} />
          <h1 className="text-4xl font-extrabold tracking-[0.04em] text-white sm:text-[46px] leading-none">
            WEATHER
          </h1>
        </div>

        <p className="text-xs font-medium tracking-wide text-slate-200/85 sm:text-sm">
          Rain, wind, UV, Swell, Snow &amp; Pressure on WeatherRadar
        </p>
      </div>

      {/* Right: Modern Location Picker + Today Card + Pressure Card */}
      <div className="flex flex-wrap items-stretch gap-3 sm:flex-nowrap">
        {/* Modern Location Picker beside Today Card */}
        <div ref={pickerRef} className="relative flex items-stretch">
          <div className="glass-card glass-card-hover flex items-center gap-1 rounded-2xl px-2 py-2">
            <button
              type="button"
              onClick={() => setPickerOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl px-2.5 py-1.5 text-left transition hover:bg-white/10 cursor-pointer"
              title="Change location"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-400/20 text-sky-300">
                <MdLocationOn className="text-lg" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] font-medium uppercase tracking-wider text-slate-300/80">
                  Location
                </span>
                <span className="max-w-[140px] truncate text-sm font-semibold text-white">
                  {displayLocation}
                </span>
              </div>
              <MdKeyboardArrowDown
                className={`ml-0.5 text-lg text-slate-300 transition-transform duration-200 ${
                  pickerOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <span className="h-7 w-[1px] bg-white/12" />

            <button
              type="button"
              onClick={onUseCurrentLocation}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-200 transition hover:bg-white/10 hover:text-sky-300 cursor-pointer"
              title="Use current GPS location"
              aria-label="Use current GPS location"
            >
              <MdMyLocation className="text-base" />
            </button>
          </div>

          {/* Dropdown Popover */}
          {pickerOpen && (
            <div className="absolute left-0 top-full z-50 mt-2.5 w-72 overflow-hidden rounded-2xl border border-white/15 bg-[#1b2938]/95 p-3 shadow-2xl backdrop-blur-xl sm:w-80">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3 py-2 focus-within:border-sky-400/60"
              >
                <MdSearch className="shrink-0 text-base text-sky-300" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search city or region..."
                  autoFocus
                  className="w-full bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    className="text-slate-400 hover:text-white cursor-pointer"
                    aria-label="Clear search"
                  >
                    <MdClose className="text-sm" />
                  </button>
                )}
              </form>

              {/* Use Current Location */}
              <button
                type="button"
                onClick={() => {
                  onUseCurrentLocation();
                  setPickerOpen(false);
                }}
                className="mt-2.5 flex w-full items-center gap-2 rounded-xl bg-sky-500/15 px-3 py-2 text-left text-xs font-medium text-sky-200 transition hover:bg-sky-500/25 cursor-pointer"
              >
                <MdMyLocation className="text-sm text-sky-300" />
                <span>Detect my current location</span>
              </button>

              {/* Search Results or Popular Cities */}
              <div className="mt-3">
                <p className="mb-1.5 px-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {query.trim().length >= 2
                    ? isSearching
                      ? "Searching..."
                      : "Search Results"
                    : "Popular Cities"}
                </p>

                {query.trim().length >= 2 ? (
                  suggestions.length > 0 ? (
                    <div className="flex flex-col gap-1">
                      {suggestions.map((item, idx) => (
                        <button
                          key={`${item.name}-${item.country}-${idx}`}
                          type="button"
                          onClick={() => selectCity(item.name)}
                          className="flex items-center justify-between rounded-xl px-3 py-2 text-xs text-slate-100 transition hover:bg-white/10 cursor-pointer"
                        >
                          <span className="flex items-center gap-2 font-medium">
                            <MdLocationOn className="text-sm text-sky-300" />
                            {item.name}
                            {item.country && (
                              <span className="text-[10px] text-slate-400">
                                {item.country}
                              </span>
                            )}
                          </span>
                          {typeof item.temp === "number" && (
                            <span className="font-semibold text-amber-300 tabular-nums">
                              {item.temp}°
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  ) : (
                    !isSearching && (
                      <button
                        type="button"
                        onClick={() => selectCity(query)}
                        className="w-full rounded-xl px-3 py-2 text-left text-xs text-slate-300 hover:bg-white/10 cursor-pointer"
                      >
                        Search for &ldquo;{query.trim()}&rdquo;
                      </button>
                    )
                  )
                ) : (
                  <div className="grid grid-cols-2 gap-1.5">
                    {POPULAR_CITIES.map((city) => (
                      <button
                        key={city.name}
                        type="button"
                        onClick={() => selectCity(city.name)}
                        className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-xs transition cursor-pointer ${
                          cityName.toLowerCase() === city.name.toLowerCase()
                            ? "bg-sky-500/25 font-semibold text-white border border-sky-400/30"
                            : "bg-white/5 text-slate-200 hover:bg-white/12"
                        }`}
                      >
                        <span className="truncate">{city.name}</span>
                        <span className="text-[10px] text-slate-400">
                          {city.country}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Today Summary Pill Card */}
        <div className="glass-card glass-card-hover flex flex-1 items-center justify-between gap-4 rounded-2xl px-5 py-3 sm:flex-initial sm:min-w-[300px]">
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-white/95">Today</span>
            <span className="text-[11px] font-medium text-sky-200/85 truncate max-w-[95px]">
              {cityName}
            </span>
          </div>
          <WeatherConditionIcon condition={conditionType} size={38} />
          <span className="text-sm font-medium capitalize text-white/95">
            {conditionLabel}
          </span>
          <span className="text-sm font-semibold text-white tabular-nums">
            {highTemp}° / {lowTemp}°
          </span>
        </div>

        {/* Pressure Card */}
        <div className="glass-card glass-card-hover flex min-w-[165px] items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <div className="flex flex-col justify-between gap-1.5">
            <span className="text-xs font-medium text-slate-300">Pressure</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-semibold tracking-tight text-white tabular-nums">
                {pressure}
              </span>
              <span className="text-[11px] font-medium text-slate-300/80">
                hpa
              </span>
            </div>
          </div>

          {/* Lime/Yellow Circular Pressure Gauge */}
          <div className="relative flex h-13 w-13 items-center justify-center">
            <svg className="h-13 w-13 rotate-[130deg]" viewBox="0 0 52 52">
              <defs>
                <linearGradient
                  id="pressureArcGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#A3E635" />
                  <stop offset="100%" stopColor="#FACC15" />
                </linearGradient>
              </defs>
              <circle
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="4.5"
                strokeDasharray={`${arcLength} ${circumference}`}
                strokeLinecap="round"
              />
              <circle
                cx="26"
                cy="26"
                r={radius}
                fill="none"
                stroke="url(#pressureArcGrad)"
                strokeWidth="4.5"
                strokeDasharray={`${arcLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            </svg>
            {/* Inner gauge needle icon */}
            <svg
              className="absolute h-5 w-5 text-slate-300/85"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M12 14V6" />
              <circle cx="12" cy="14" r="2" fill="currentColor" />
              <path d="M8.5 18h7" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
