"use client"

import { Card } from "@/components/ui/card"
import { useWeather } from "@/contexts/weather-context"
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

export function HourlyForecast() {
  const { weather, isLoading } = useWeather()

  if (isLoading || !weather) {
    return (
      <Card className="p-6 bg-card border-border">
        <div className="animate-pulse">
          <div className="h-6 bg-secondary rounded w-1/4 mb-4"></div>
          <div className="flex gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="min-w-[60px] sm:min-w-[80px] h-32 bg-secondary rounded-lg"></div>
            ))}
          </div>
        </div>
      </Card>
    )
  }

  const hourlyData = weather.hourly.time.slice(0, 8).map((time, index) => {
    const date = new Date(time)
    return {
      time: date.toLocaleTimeString("en-US", { hour: "numeric", hour12: true }),
      temp: Math.round(weather.hourly.temperature[index]),
      weatherCode: weather.hourly.weatherCode[index],
    }
  })

  return (
    <Card className="p-6 bg-card border-border">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">Hourly Forecast</h3>

      <div className="flex gap-2 sm:gap-4 overflow-x-auto pb-2">
        {hourlyData.map((hour, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 sm:gap-3 min-w-[60px] sm:min-w-[80px] rounded-lg bg-secondary p-3 sm:p-4 hover:bg-secondary/80 transition-colors"
          >
            <span className="text-xs text-muted-foreground font-medium">{hour.time}</span>
            <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-primary/10">
              <WeatherIcon code={hour.weatherCode} className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
            </div>
            <span className="text-base sm:text-lg font-semibold text-foreground font-mono">{hour.temp}°</span>
          </div>
        ))}
      </div>
    </Card>
  )
}