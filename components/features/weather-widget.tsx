"use client";

import { useEffect, useMemo, useState } from "react";
import { CloudSun, Droplets, Sunrise, Sunset, Wind } from "lucide-react";

type WeatherState = {
  temperature: number | null;
  humidity: number | null;
  wind: number | null;
  sunrise: string | null;
  sunset: string | null;
};

const fallbackWeather: WeatherState = {
  temperature: 29,
  humidity: 78,
  wind: 8,
  sunrise: "06:00",
  sunset: "18:25"
};

function formatTime(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleTimeString("en-LK", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Colombo"
  });
}

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherState>(fallbackWeather);

  useEffect(() => {
    let ignore = false;

    async function loadWeather() {
      try {
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=6.77&longitude=79.94&current=temperature_2m,relative_humidity_2m,wind_speed_10m&daily=sunrise,sunset&timezone=Asia%2FColombo&forecast_days=1"
        );
        const data = await response.json();

        if (!ignore) {
          setWeather({
            temperature: Math.round(data.current?.temperature_2m ?? fallbackWeather.temperature),
            humidity: data.current?.relative_humidity_2m ?? fallbackWeather.humidity,
            wind: Math.round(data.current?.wind_speed_10m ?? fallbackWeather.wind),
            sunrise: formatTime(data.daily?.sunrise?.[0]) ?? fallbackWeather.sunrise,
            sunset: formatTime(data.daily?.sunset?.[0]) ?? fallbackWeather.sunset
          });
        }
      } catch {
        if (!ignore) setWeather(fallbackWeather);
      }
    }

    loadWeather();
    return () => {
      ignore = true;
    };
  }, []);

  const cards = useMemo(
    () => [
      { label: "Now", value: `${weather.temperature} deg C`, icon: CloudSun },
      { label: "Humidity", value: `${weather.humidity}%`, icon: Droplets },
      { label: "Wind", value: `${weather.wind} km/h`, icon: Wind },
      { label: "Sunrise", value: weather.sunrise ?? "06:00", icon: Sunrise },
      { label: "Sunset", value: weather.sunset ?? "18:25", icon: Sunset }
    ],
    [weather]
  );

  return (
    <div className="border border-forest-900/12 bg-sand-50 p-5 shadow-soft">
      <div className="flex items-end justify-between gap-4 border-b border-forest-900/10 pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-gold-700">
            Live planning
          </p>
          <h3 className="mt-2 font-serif text-3xl text-forest-950">
            Kahapola Today
          </h3>
        </div>
        <span className="text-right text-xs text-earth-700">
          Asia/Colombo
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-forest-900/5 p-4">
            <Icon aria-hidden="true" className="size-5 text-gold-700" />
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.16em] text-earth-700">
              {label}
            </p>
            <p className="mt-1 font-serif text-2xl text-forest-950">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
