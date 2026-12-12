"use client";

import React, { useMemo } from "react";
import axios from "axios";
import { format, parseISO } from "date-fns";
import { useAtom } from "jotai";
import { placeAtom } from "./atom";
import useWeatherData, { useAirQualityData } from "@/hooks/useWeatherData";
import WeatherHeader from "@/components/dashboard/WeatherHeader";
import KeepsRainingCard from "@/components/dashboard/KeepsRainingCard";
import HourlyForecastCard, {
  HourlyPoint,
} from "@/components/dashboard/HourlyForecastCard";
import MetricGaugesGrid from "@/components/dashboard/MetricGaugesGrid";
import WidgetCard from "@/components/dashboard/WidgetCard";
import AirQualityCard, {
  PollutantItem,
} from "@/components/dashboard/AirQualityCard";
import RadarCard from "@/components/dashboard/RadarCard";

const FALLBACK_HOURLY: HourlyPoint[] = [
  {
    time: "09:00",
    pop: 68,
    temp: 24,
    feelsLike: 24,
    windSpeed: 6.0,
    condition: "Rain",
  },
  {
    time: "10:00",
    pop: 100,
    temp: 25,
    feelsLike: 25,
    windSpeed: 6.0,
    condition: "Rain",
  },
  {
    time: "11:00",
    pop: 75,
    temp: 25,
    feelsLike: 27,
    windSpeed: 7.0,
    condition: "Rain",
  },
  {
    time: "12:00",
    pop: 35,
    temp: 25,
    feelsLike: 26,
    windSpeed: 6.0,
    condition: "Rain",
  },
  {
    time: "13:00",
    pop: 0,
    temp: 26,
    feelsLike: 27,
    windSpeed: 3.0,
    condition: "Clear",
  },
  {
    time: "14:00",
    pop: 0,
    temp: 27,
    feelsLike: 28,
    windSpeed: 1.0,
    condition: "Clear",
  },
];

const AQI_STATUS_MAP: Record<
  number,
  { label: string; score: number; description: string }
> = {
  1: {
    label: "Good",
    score: 30,
    description:
      "Air quality is considered satisfactory, and air pollution poses little or no risk.",
  },
  2: {
    label: "Fair",
    score: 62,
    description:
      "Air quality is acceptable; moderate health concern for very sensitive individuals.",
  },
  3: {
    label: "Moderate",
    score: 108,
    description:
      "Sensitive groups may experience health effects; general public less likely affected.",
  },
  4: {
    label: "Poor",
    score: 165,
    description:
      "Everyone may begin to experience health effects; sensitive groups more seriously.",
  },
  5: {
    label: "Very Poor",
    score: 240,
    description:
      "Health alert: everyone may experience more serious health effects.",
  },
};

export default function Home() {
  const [place, setPlace] = useAtom(placeAtom);
  const { isLoading, data } = useWeatherData(place);
  const { data: aqiData } = useAirQualityData(
    data?.city?.coord?.lat,
    data?.city?.coord?.lon,
  );

  const firstData = data?.list?.[0];

  const cityName = data?.city?.name || place || "Weather";
  const countryCode = data?.city?.country;
  const timezoneOffsetSeconds = data?.city?.timezone;
  const conditionLabel = firstData?.weather?.[0]?.description ?? "Heavy rain";
  const conditionType = firstData?.weather?.[0]?.main ?? "Rain";
  const currentTemp = firstData ? Math.round(firstData.main.temp - 273.15) : 24;
  const highTemp = firstData
    ? Math.round(firstData.main.temp_max - 273.15)
    : 24;
  const lowTemp = firstData ? Math.round(firstData.main.temp_min - 273.15) : 22;
  const pressure = firstData?.main?.pressure ?? 1012;
  const windSpeedMph = firstData ? firstData.wind.speed * 2.237 : 7.4;
  const windDeg = firstData?.wind?.deg ?? 140;
  const feelsLike = firstData
    ? Math.round(firstData.main.feels_like - 273.15)
    : 31;
  const visibilityKm = firstData
    ? Math.round((firstData.visibility / 1000) * 10) / 10
    : 9.0;
  const precipitationMm = useMemo(() => {
    if (!firstData) return 0.8;
    const pop = firstData.pop ?? 0;
    return pop > 0 ? Math.round(pop * 1.2 * 10) / 10 : 0.0;
  }, [firstData]);

  const hourlyPoints: HourlyPoint[] = useMemo(() => {
    if (!data?.list || data.list.length < 6) return FALLBACK_HOURLY;
    return data.list.slice(0, 6).map((entry) => ({
      time: format(parseISO(entry.dt_txt), "HH:mm"),
      pop: Math.round((entry.pop ?? 0) * 100),
      temp: Math.round(entry.main.temp - 273.15),
      feelsLike: Math.round(entry.main.feels_like - 273.15),
      windSpeed: Math.round(entry.wind.speed * 2.237 * 10) / 10,
      condition: entry.weather?.[0]?.main ?? "Rain",
    }));
  }, [data]);

  const rainCurvePoints = useMemo(() => {
    if (!data?.list || data.list.length < 8) return undefined;
    return data.list
      .slice(0, 8)
      .map((entry) => Math.max(0.08, Math.min(entry.pop ?? 0.2, 0.9)));
  }, [data]);

  const aqiEntry = aqiData?.list?.[0];
  const aqiLevel = aqiEntry?.main?.aqi ?? 1;
  const aqiMeta = AQI_STATUS_MAP[aqiLevel] ?? AQI_STATUS_MAP[1];

  const pollutants: PollutantItem[] = useMemo(() => {
    if (!aqiEntry) {
      return [
        { label: "PM2.5", value: 10, level: "good" },
        { label: "PM10", value: 7, level: "good" },
        { label: "SO2", value: 3, level: "good" },
        { label: "NO2", value: 2, level: "good" },
        { label: "O3", value: 1, level: "good" },
        { label: "CO", value: 6, level: "moderate" },
      ];
    }
    const c = aqiEntry.components;
    return [
      {
        label: "PM2.5",
        value: c.pm2_5,
        level: c.pm2_5 > 35 ? "poor" : c.pm2_5 > 15 ? "moderate" : "good",
      },
      {
        label: "PM10",
        value: c.pm10,
        level: c.pm10 > 50 ? "poor" : c.pm10 > 25 ? "moderate" : "good",
      },
      {
        label: "SO2",
        value: c.so2,
        level: c.so2 > 20 ? "moderate" : "good",
      },
      {
        label: "NO2",
        value: c.no2,
        level: c.no2 > 40 ? "moderate" : "good",
      },
      {
        label: "O3",
        value: c.o3,
        level: c.o3 > 100 ? "moderate" : "good",
      },
      {
        label: "CO",
        value: Math.round(c.co / 100),
        level: c.co > 400 ? "moderate" : "good",
      },
    ];
  }, [aqiEntry]);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${process.env.NEXT_PUBLIC_WEATHER_KEY}`,
        );
        if (response.data?.name) {
          setPlace(response.data.name);
        }
      } catch {
        // Keep current city if geolocation lookup fails
      }
    });
  };

  return (
    <div className="weather-bg min-h-screen w-full text-white selection:bg-sky-400/30">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Top Header Row */}
        <WeatherHeader
          cityName={cityName}
          countryCode={countryCode}
          conditionLabel={conditionLabel}
          conditionType={conditionType}
          highTemp={highTemp}
          lowTemp={lowTemp}
          pressure={pressure}
          onSearchCity={(city) => setPlace(city)}
          onUseCurrentLocation={handleUseCurrentLocation}
        />

        {isLoading && (
          <div className="flex items-center gap-2 text-xs text-sky-200/80">
            <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
            <span>Syncing live weather data for {place}...</span>
          </div>
        )}

        {/* Main 3-Column Bento Dashboard */}
        <main className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Column: Keeps raining + Hourly Forecast */}
          <section className="flex flex-col gap-4 lg:col-span-5">
            <KeepsRainingCard
              title={
                conditionType.toLowerCase().includes("rain")
                  ? "Keeps raining"
                  : `Outlook: ${conditionLabel}`
              }
              points={rainCurvePoints}
            />
            <HourlyForecastCard items={hourlyPoints} />
          </section>

          {/* Middle Column: 2x2 Metric Gauges + Widget Card */}
          <section className="flex flex-col gap-4 lg:col-span-4">
            <MetricGaugesGrid
              windSpeedMph={windSpeedMph}
              windDeg={windDeg}
              feelsLike={feelsLike}
              visibilityKm={visibilityKm}
              precipitationMm={precipitationMm}
            />
            <WidgetCard
              cityName={cityName}
              countryCode={countryCode}
              temp={currentTemp}
              condition={conditionLabel}
              timezoneOffsetSeconds={timezoneOffsetSeconds}
            />
          </section>

          {/* Right Column: Air Quality Index + Radar Map */}
          <section className="flex flex-col gap-4 lg:col-span-3">
            <AirQualityCard
              aqiValue={aqiMeta.score}
              status={aqiMeta.label}
              description={aqiMeta.description}
              pollutants={pollutants}
            />
            <RadarCard cityName={cityName} aqiValue={aqiMeta.score} />
          </section>
        </main>

        {/* Footer Credit */}
        <footer className="glass-card flex flex-col items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xs text-slate-300/90 sm:flex-row">
          Developed by{" "}
          <a
            href="https://www.wapborhan.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-sky-300 transition hover:text-sky-200 hover:underline"
          >
            Borhan Uddin
          </a>
        </footer>
      </div>
    </div>
  );
}
