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

export function WeatherForecast() {
  const { weather, isLoading } = useWeather()

  if (isLoading || !weather) {
    return (
      <Card className="p-6 bg-card border-border">
        <div className="animate-pulse space-y-3">
          <div className="h-6 bg-secondary rounded w-1/4 mb-4"></div>
          {[...Array(7)].map((_, i) => (
            <div key={i} className="h-16 bg-secondary rounded-lg"></div>
          ))}
        </div>
      </Card>
    )
  }

  const forecastData = weather.daily.time.map((time, index) => {
    const date = new Date(time)
    const dayName = date.toLocaleDateString("en-US", { weekday: "long" })
    return {
      day: dayName,
      high: Math.round(weather.daily.temperatureMax[index]),
      low: Math.round(weather.daily.temperatureMin[index]),
      weatherCode: weather.daily.weatherCode[index],
      precipitation: weather.daily.precipitationProbability[index] || 0,
    }
  })

  return (
    <Card className="p-6 bg-card border-border">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">7-Day Forecast</h3>

      <div className="space-y-3">
        {forecastData.map((day, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between rounded-lg bg-secondary p-4 hover:bg-secondary/80 transition-colors gap-3"
          >
            <div className="flex items-center gap-4 flex-1">
              <span className="text-sm font-medium text-foreground w-24 truncate">{day.day}</span>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <WeatherIcon code={day.weatherCode} className="h-5 w-5 text-primary" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 w-full sm:w-auto">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Precip</span>
                <span className="text-sm font-semibold text-primary font-mono">{day.precipitation}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground font-mono">{day.high}°</span>
                <span className="text-sm text-muted-foreground font-mono">{day.low}°</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}