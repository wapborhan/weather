"use client";

import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { WeatherData } from "@/utils/types";

export interface AirQualityResponse {
  list: {
    main: {
      aqi: number; // 1 = Good, 2 = Fair, 3 = Moderate, 4 = Poor, 5 = Very Poor
    };
    components: {
      co: number;
      no: number;
      no2: number;
      o3: number;
      so2: number;
      pm2_5: number;
      pm10: number;
      nh3: number;
    };
  }[];
}

const fetchWeather = async (place: string): Promise<WeatherData> => {
  const { data } = await axios.get(
    `https://api.openweathermap.org/data/2.5/forecast`,
    {
      params: {
        q: place,
        appid: process.env.NEXT_PUBLIC_WEATHER_KEY,
        cnt: 56,
      },
    }
  );

  return data;
};

const fetchAirQuality = async (
  lat: number,
  lon: number
): Promise<AirQualityResponse> => {
  const { data } = await axios.get(
    `https://api.openweathermap.org/data/2.5/air_pollution`,
    {
      params: {
        lat,
        lon,
        appid: process.env.NEXT_PUBLIC_WEATHER_KEY,
      },
    }
  );
  return data;
};

const useWeatherData = (place: string) => {
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["weather", place],
    queryFn: () => fetchWeather(place),
    enabled: !!place,
    retry: 1,
  });

  return { isLoading, error, data, refetch };
};

export const useAirQualityData = (lat?: number, lon?: number) => {
  return useQuery({
    queryKey: ["air-quality", lat, lon],
    queryFn: () => fetchAirQuality(lat!, lon!),
    enabled: typeof lat === "number" && typeof lon === "number",
    retry: 1,
  });
};

export default useWeatherData;
