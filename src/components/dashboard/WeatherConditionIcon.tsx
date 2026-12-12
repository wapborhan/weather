"use client";

import React from "react";

interface WeatherConditionIconProps {
  condition?: string;
  size?: number;
  className?: string;
}

export function BrandWeatherLogo({ size = 56 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,0.35)]"
    >
      <defs>
        <radialGradient id="brandSun" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFE566" />
          <stop offset="60%" stopColor="#FFB800" />
          <stop offset="100%" stopColor="#F58200" />
        </radialGradient>
        <linearGradient id="brandCloud" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D7E2EC" />
        </linearGradient>
      </defs>
      {/* Sun */}
      <circle cx="24" cy="21" r="13" fill="url(#brandSun)" />
      {/* Cloud */}
      <path
        d="M19 46H46C51.5228 46 56 41.5228 56 36C56 30.8975 52.178 26.6879 47.2422 26.0774C45.7928 19.7443 40.1235 15 33.35 15C25.5352 15 19.2 21.3352 19.2 29.15C19.2 29.4193 19.2075 29.6869 19.2224 29.9525C14.6143 30.5768 11 34.5248 11 39.3C11 43.0003 14.5817 46 19 46Z"
        fill="url(#brandCloud)"
      />
      {/* Raindrops */}
      <g fill="#E2EEFA">
        <path d="M23 50C23 50 20.5 53.5 20.5 55.2C20.5 56.58 21.62 57.7 23 57.7C24.38 57.7 25.5 56.58 25.5 55.2C25.5 53.5 23 50 23 50Z" />
        <path d="M33.5 52C33.5 52 31 55.5 31 57.2C31 58.58 32.12 59.7 33.5 59.7C34.88 59.7 36 58.58 36 57.2C36 55.5 33.5 52 33.5 52Z" />
        <path d="M44 49.5C44 49.5 41.5 53 41.5 54.7C41.5 56.08 42.62 57.2 44 57.2C45.38 57.2 46.5 56.08 46.5 54.7C46.5 53 44 49.5 44 49.5Z" />
      </g>
    </svg>
  );
}

export default function WeatherConditionIcon({
  condition = "rain",
  size = 28,
  className = "",
}: WeatherConditionIconProps) {
  const normalized = condition.toLowerCase();

  if (normalized.includes("clear") || normalized.includes("sun")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <radialGradient id="sunOrb" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFE14D" />
            <stop offset="65%" stopColor="#FFA800" />
            <stop offset="100%" stopColor="#F57C00" />
          </radialGradient>
        </defs>
        <circle cx="18" cy="18" r="10.5" fill="url(#sunOrb)" />
      </svg>
    );
  }

  if (normalized.includes("cloud") && !normalized.includes("rain")) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
        </defs>
        <circle cx="13" cy="14" r="5.5" fill="#FBBF24" />
        <path
          d="M11 26H26.5C29.5376 26 32 23.5376 32 20.5C32 17.6388 29.8114 15.2917 27.0185 15.0252C26.1839 11.5732 23.0772 9 19.375 9C15.0258 9 11.5 12.5258 11.5 16.875C11.5 17.0715 11.5072 17.2664 11.5213 17.4593C8.96935 17.8548 7 20.0626 7 22.75C7 24.5449 8.79086 26 11 26Z"
          fill="url(#cloudGrad)"
        />
      </svg>
    );
  }

  // Default: Rain cloud (matches design's crisp white cloud + cyan raindrops)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="rainCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCE6F2" />
        </linearGradient>
      </defs>
      <path
        d="M10.5 23.5H26C29.0376 23.5 31.5 21.0376 31.5 18C31.5 15.1388 29.3114 12.7917 26.5185 12.5252C25.6839 9.0732 22.5772 6.5 18.875 6.5C14.5258 6.5 11 10.0258 11 14.375C11 14.5715 11.0072 14.7664 11.0213 14.9593C8.46935 15.3548 6.5 17.5626 6.5 20.25C6.5 22.0449 8.29086 23.5 10.5 23.5Z"
        fill="url(#rainCloudGrad)"
      />
      <g fill="#5BC8F8">
        <path d="M12.5 26L11.2 29C10.9 29.6 11.35 30.3 12 30.3C12.65 30.3 13.1 29.6 12.8 29L12.5 26Z" />
        <path d="M18.2 27.5L16.9 30.5C16.6 31.1 17.05 31.8 17.7 31.8C18.35 31.8 18.8 31.1 18.5 30.5L18.2 27.5Z" />
        <path d="M23.8 26L22.5 29C22.2 29.6 22.65 30.3 23.3 30.3C23.95 30.3 24.4 29.6 24.1 29L23.8 26Z" />
      </g>
    </svg>
  );
}
