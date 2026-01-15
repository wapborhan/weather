"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface CityContextType {
  place: string;
  setPlace: React.Dispatch<React.SetStateAction<string>>;
  loadingCity: boolean;
  setLoadingCity: React.Dispatch<React.SetStateAction<boolean>>;
}

const CityContext = createContext<CityContextType | undefined>(undefined);

export const CityProvider = ({ children }: { children: ReactNode }) => {
  const [place, setPlace] = useState("Bherāmāra");
  const [loadingCity, setLoadingCity] = useState(false);

  return (
    <CityContext.Provider
      value={{ place, setPlace, loadingCity, setLoadingCity }}
    >
      {children}
    </CityContext.Provider>
  );
};

// custom hook (recommended)
export const useCity = () => {
  const context = useContext(CityContext);
  if (!context) {
    throw new Error("useCity must be used within CityProvider");
  }
  return context;
};
