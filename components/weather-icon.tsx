"use client"

import { Cloud, CloudRain, CloudSnow, CloudLightning, CloudFog, Sun } from "lucide-react"

interface WeatherIconProps {
  code: number
  className?: string
}

export function WeatherIcon({ code, className }: WeatherIconProps) {
  // Clear sky
  if (code === 0 || code === 1) {
    return <Sun className={className} />
  }

  // Partly cloudy / Overcast
  if (code === 2 || code === 3) {
    return <Cloud className={className} />
  }

  // Fog
  if (code >= 45 && code <= 48) {
    return <CloudFog className={className} />
  }

  // Rain / Drizzle
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return <CloudRain className={className} />
  }

  // Snow
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) {
    return <CloudSnow className={className} />
  }

  // Thunderstorm
  if (code >= 95) {
    return <CloudLightning className={className} />
  }

  // Default
  return <Cloud className={className} />
}
