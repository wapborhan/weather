# WeatherRadar Dashboard

A modern, atmospheric glassmorphic weather dashboard built with **Next.js 16**, **React 19**, **Tailwind CSS v4**, and **TypeScript**, powered by live **OpenWeatherMap** forecast and air quality data.

## Features

- **Modern Location Picker**: Search any city with live OpenWeatherMap autocomplete, switch between popular cities, or detect your current location via browser GPS.
- **Today Summary & Pressure Gauge**: Displays the active city, current condition icon, high/low temperatures, and an animated atmospheric pressure arc gauge.
- **Rain Outlook & Hourly Forecast**:
  - **Keeps Raining** smooth SVG wave area chart with 3-tier rain intensity axis.
  - **Interactive Hourly Forecast** with selectable time columns, precipitation probability, dual-line temperature vs. feels-like chart, and wind speeds.
- **2×2 Metric Gauges**:
  - **Wind Speed** with rotating N/E/S/W compass dial.
  - **Feels Like**, **Visibility**, and **Precipitation** circular arc gauges.
- **Live Location-Time Widgets**:
  - Dual weather widget previews featuring a **live flip-clock** and date synchronized to the selected city's UTC timezone offset (`data.city.timezone`).
- **Air Quality Index & Radar Map**:
  - Live **AQI** score, health status description, and 6 pollutant indicators (`PM2.5`, `PM10`, `SO2`, `NO2`, `O3`, `CO`).
  - Interactive **Radar** card with `AQI` / `RAIN` overlay toggle, scale bar, and map controls.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Static Export)
- **UI & Styling**: [Tailwind CSS v4](https://tailwindcss.com/) + Custom Glassmorphic Utilities & Inline SVGs
- **State & Data Fetching**: [TanStack React Query](https://tanstack.com/query), [Jotai](https://jotai.org/), [Axios](https://axios-http.com/)
- **Icons & Dates**: `react-icons`, `date-fns`

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the project root with your OpenWeatherMap API key:
   ```env
   NEXT_PUBLIC_WEATHER_KEY=your_openweathermap_api_key
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to GitHub Pages

This project is pre-configured for static export (`output: "export"` in `next.config.ts`) and includes a GitHub Actions workflow at `.github/workflows/nextjs.yml`.

1. Go to your repository on GitHub → **Settings** → **Pages** and set **Source** to **GitHub Actions**.
2. Go to **Settings** → **Secrets and variables** → **Actions** and add a repository secret named `NEXT_PUBLIC_WEATHER_KEY` with your OpenWeatherMap API key.
3. Push to the `main` branch (or trigger the **Deploy Next.js site to Pages** workflow manually from the **Actions** tab).

## Developer

Developed by **Borhan Uddin**  
Website: [www.wapborhan.com](https://www.wapborhan.com)
