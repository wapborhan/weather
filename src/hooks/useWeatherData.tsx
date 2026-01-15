"use client";

import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { WeatherData } from "@/utils/types";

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

const useWeatherData = (place: string) => {
  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["weather", place],
    queryFn: () => fetchWeather(place),
    enabled: !!place, // place না থাকলে call হবে না
  });

  return { isLoading, error, data, refetch };
};

export default useWeatherData;
