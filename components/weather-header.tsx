"use client"

import { Cloud, MapPin, Search } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useWeather } from "@/contexts/weather-context"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState } from "react"
import type { LocationData } from "@/lib/weather-api"

export function WeatherHeader() {
  const { location, setLocation, searchLocations, getCurrentLocation } = useWeather()
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<LocationData[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (query: string) => {
    setSearchQuery(query)
    if (query.length < 2) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    try {
      const results = await searchLocations(query)
      setSearchResults(results)
    } catch (error) {
      console.error("Search error:", error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleSelectLocation = (selectedLocation: LocationData) => {
    setLocation(selectedLocation)
    setSearchQuery("")
    setSearchResults([])
  }

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
          <Cloud className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Weather Dashboard</h1>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            <span className="truncate max-w-[200px]">
              {location ? `${location.name}${location.country ? `, ${location.country}` : ""}` : "Loading..."}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 w-full sm:w-auto">
        <div className="relative flex-1 sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search location..."
            className="pl-9 bg-card border-border"
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
          />
          {searchResults.length > 0 && (
            <div className="absolute top-full mt-2 w-full rounded-lg bg-card border border-border shadow-lg z-50 max-h-64 overflow-y-auto">
              {searchResults.map((result, index) => (
                <button
                  key={index}
                  className="w-full text-left px-4 py-3 hover:bg-secondary transition-colors flex items-center gap-2"
                  onClick={() => handleSelectLocation(result)}
                >
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-foreground truncate">
                    {result.name}, {result.country}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
        <Button
          variant="outline"
          size="icon"
          className="shrink-0 bg-transparent"
          onClick={getCurrentLocation}
          title="Use current location"
        >
          <MapPin className="h-4 w-4" />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  )
}