"use client"

import { Card } from "@/components/ui/card"
import { Eye, Sunrise, Sunset, Thermometer, Wind } from "lucide-react"
import { useWeather } from "@/contexts/weather-context"

function Sun({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      height="24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}

export function WeatherMetrics() {
  const { weather, isLoading } = useWeather()

  if (isLoading || !weather) {
    return (
      <div className="space-y-3">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="p-4 bg-card border-border">
            <div className="animate-pulse h-10 bg-secondary rounded"></div>
          </Card>
        ))}
      </div>
    )
  }

  const sunrise = new Date(weather.daily.sunrise[0]).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })

  const sunset = new Date(weather.daily.sunset[0]).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  })

  const getUVIndexLabel = (uv: number) => {
    if (uv <= 2) return "Low"
    if (uv <= 5) return "Moderate"
    if (uv <= 7) return "High"
    if (uv <= 10) return "Very High"
    return "Extreme"
  }

  const metrics = [
    { label: "Feels Like", value: `${weather.current.feelsLike}°F`, icon: Thermometer, color: "text-accent" },
    {
      label: "UV Index",
      value: `${weather.current.uvIndex} ${getUVIndexLabel(weather.current.uvIndex)}`,
      icon: Sun,
      color: "text-accent",
    },
    { label: "Visibility", value: `${weather.current.visibility} mi`, icon: Eye, color: "text-primary" },
    { label: "Wind Speed", value: `${weather.current.windSpeed} mph`, icon: Wind, color: "text-primary" },
    { label: "Sunrise", value: sunrise, icon: Sunrise, color: "text-accent" },
    { label: "Sunset", value: sunset, icon: Sunset, color: "text-primary" },
  ]

  return (
    <div className="space-y-3">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        return (
          <Card key={index} className="p-4 bg-card border-border hover:bg-card/80 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                  <Icon className={`h-5 w-5 ${metric.color}`} />
                </div>
                <span className="text-sm text-muted-foreground truncate max-w-[120px]">{metric.label}</span>
              </div>
              <span className="text-sm font-semibold text-foreground font-mono truncate max-w-[100px] text-right">{metric.value}</span>
            </div>
          </Card>
        )
      })}
    </div>
  )
}