"use client"

import { Card } from "@/components/ui/card"
import { Droplets, Wind, Cloud } from "lucide-react"
import { useWeather } from "@/contexts/weather-context"
import { getWeatherDescription } from "@/lib/weather-api"
import { WeatherIcon } from "./weather-icon"

function getIconComponent(iconName: string) {
  const icons: Record<string, any> = {
    sun: "sun",
    cloud: "cloud",
    "cloud-rain": "cloud-rain",
    "cloud-snow": "cloud-snow",
    "cloud-lightning": "cloud-lightning",
    "cloud-fog": "cloud-fog",
  }
  return icons[iconName] || "cloud"
}

export function CurrentWeather() {
  const { weather, isLoading } = useWeather()

  if (isLoading || !weather) {
    return (
      <Card className="p-6 bg-card border-border">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-secondary rounded w-1/3"></div>
          <div className="h-16 bg-secondary rounded w-1/2"></div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6 bg-card border-border">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm text-muted-foreground">Current Weather</p>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl sm:text-6xl font-semibold tracking-tight text-foreground font-mono">
              {weather.current.temperature}°
            </span>
            <span className="text-xl sm:text-2xl text-muted-foreground">F</span>
          </div>
          <p className="text-base sm:text-lg text-foreground">{getWeatherDescription(weather.current.weatherCode)}</p>
        </div>

        <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl bg-primary/10">
          <WeatherIcon code={weather.current.weatherCode} className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-border pt-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
            <Wind className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Wind</p>
            <p className="text-sm font-semibold text-foreground font-mono">{weather.current.windSpeed} mph</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
            <Droplets className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Humidity</p>
            <p className="text-sm font-semibold text-foreground font-mono">{weather.current.humidity}%</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
            <Cloud className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Pressure</p>
            <p className="text-sm font-semibold text-foreground font-mono">{weather.current.pressure} in</p>
          </div>
        </div>
      </div>
    </Card>
  )
}