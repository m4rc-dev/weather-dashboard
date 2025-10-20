"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { fetchWeatherData, searchLocation, type WeatherData, type LocationData } from "@/lib/weather-api"

interface WeatherContextType {
  location: LocationData | null
  weather: WeatherData | null
  isLoading: boolean
  error: Error | null
  setLocation: (location: LocationData) => void
  searchLocations: (query: string) => Promise<LocationData[]>
  getCurrentLocation: () => void
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined)

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [location, setLocationState] = useState<LocationData | null>(null)
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (!location) return

    const fetchWeather = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const data = await fetchWeatherData(location.latitude, location.longitude)
        setWeather(data)
      } catch (err) {
        setError(err instanceof Error ? err : new Error("Failed to fetch weather data"))
      } finally {
        setIsLoading(false)
      }
    }

    fetchWeather()

    // Refresh every 5 minutes
    const interval = setInterval(fetchWeather, 300000)
    return () => clearInterval(interval)
  }, [location])

  const setLocation = (newLocation: LocationData) => {
    setLocationState(newLocation)
  }

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      console.error("Geolocation is not supported by your browser")
      return
    }

    setIsLoading(true)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords

        // Reverse geocode to get location name
        try {
          const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?latitude=${latitude}&longitude=${longitude}&count=1&language=en&format=json`,
          )
          const data = await response.json()

          if (data.results && data.results[0]) {
            setLocation({
              name: data.results[0].name,
              country: data.results[0].country,
              latitude,
              longitude,
            })
          } else {
            setLocation({
              name: "Current Location",
              country: "",
              latitude,
              longitude,
            })
          }
        } catch (err) {
          setLocation({
            name: "Current Location",
            country: "",
            latitude,
            longitude,
          })
        }
      },
      (error) => {
        console.error("Error getting location:", error)
        // Default to San Francisco if geolocation fails
        setLocation({
          name: "San Francisco",
          country: "United States",
          latitude: 37.7749,
          longitude: -122.4194,
        })
        setIsLoading(false)
      },
    )
  }

  // Get user's location on mount
  useEffect(() => {
    getCurrentLocation()
  }, [])

  return (
    <WeatherContext.Provider
      value={{
        location,
        weather,
        isLoading,
        error,
        setLocation,
        searchLocations: searchLocation,
        getCurrentLocation,
      }}
    >
      {children}
    </WeatherContext.Provider>
  )
}

export function useWeather() {
  const context = useContext(WeatherContext)
  if (context === undefined) {
    throw new Error("useWeather must be used within a WeatherProvider")
  }
  return context
}
