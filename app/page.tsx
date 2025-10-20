"use client"

import { WeatherHeader } from "@/components/weather-header"
import { CurrentWeather } from "@/components/current-weather"
import { WeatherForecast } from "@/components/weather-forecast"
import { WeatherMetrics } from "@/components/weather-metrics"
import { HourlyForecast } from "@/components/hourly-forecast"
import { WeatherProvider } from "@/contexts/weather-context"

export default function WeatherDashboard() {
  return (
    <WeatherProvider>
      <main className="min-h-screen bg-background p-4 sm:p-6 md:p-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <WeatherHeader />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="md:col-span-2 lg:col-span-2 space-y-6">
              <CurrentWeather />
              <HourlyForecast />
            </div>

            <div className="space-y-6">
              <WeatherMetrics />
            </div>
          </div>

          <WeatherForecast />
        </div>
      </main>
    </WeatherProvider>
  )
}