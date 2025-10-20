export interface WeatherData {
  current: {
    temperature: number
    weatherCode: number
    windSpeed: number
    humidity: number
    pressure: number
    feelsLike: number
    uvIndex: number
    visibility: number
  }
  hourly: {
    time: string[]
    temperature: number[]
    weatherCode: number[]
  }
  daily: {
    time: string[]
    temperatureMax: number[]
    temperatureMin: number[]
    weatherCode: number[]
    precipitationProbability: number[]
    sunrise: string[]
    sunset: string[]
  }
}

export interface LocationData {
  name: string
  country: string
  latitude: number
  longitude: number
}

export async function fetchWeatherData(latitude: number, longitude: number): Promise<WeatherData> {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m,uv_index&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch&timezone=auto`,
  )

  if (!response.ok) {
    throw new Error("Failed to fetch weather data")
  }

  const data = await response.json()

  return {
    current: {
      temperature: Math.round(data.current.temperature_2m),
      weatherCode: data.current.weather_code,
      windSpeed: Math.round(data.current.wind_speed_10m),
      humidity: data.current.relative_humidity_2m,
      pressure: Number((data.current.surface_pressure * 0.02953).toFixed(1)),
      feelsLike: Math.round(data.current.apparent_temperature),
      uvIndex: Math.round(data.current.uv_index),
      visibility: 10, // Open-Meteo doesn't provide visibility in free tier
    },
    hourly: {
      time: data.hourly.time.slice(0, 24),
      temperature: data.hourly.temperature_2m.slice(0, 24),
      weatherCode: data.hourly.weather_code.slice(0, 24),
    },
    daily: {
      time: data.daily.time,
      temperatureMax: data.daily.temperature_2m_max,
      temperatureMin: data.daily.temperature_2m_min,
      weatherCode: data.daily.weather_code,
      precipitationProbability: data.daily.precipitation_probability_max,
      sunrise: data.daily.sunrise,
      sunset: data.daily.sunset,
    },
  }
}

export async function searchLocation(query: string): Promise<LocationData[]> {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`,
  )

  if (!response.ok) {
    throw new Error("Failed to search location")
  }

  const data = await response.json()

  if (!data.results) {
    return []
  }

  return data.results.map((result: any) => ({
    name: result.name,
    country: result.country,
    latitude: result.latitude,
    longitude: result.longitude,
  }))
}

export function getWeatherDescription(code: number): string {
  const weatherCodes: Record<number, string> = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Foggy",
    51: "Light Drizzle",
    53: "Drizzle",
    55: "Heavy Drizzle",
    61: "Light Rain",
    63: "Rain",
    65: "Heavy Rain",
    71: "Light Snow",
    73: "Snow",
    75: "Heavy Snow",
    77: "Snow Grains",
    80: "Light Showers",
    81: "Showers",
    82: "Heavy Showers",
    85: "Light Snow Showers",
    86: "Snow Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Thunderstorm with Hail",
  }

  return weatherCodes[code] || "Unknown"
}

export function getWeatherIcon(code: number): string {
  if (code === 0 || code === 1) return "sun"
  if (code === 2 || code === 3) return "cloud"
  if (code >= 45 && code <= 48) return "cloud-fog"
  if (code >= 51 && code <= 67) return "cloud-rain"
  if (code >= 71 && code <= 77) return "cloud-snow"
  if (code >= 80 && code <= 82) return "cloud-rain"
  if (code >= 85 && code <= 86) return "cloud-snow"
  if (code >= 95) return "cloud-lightning"
  return "cloud"
}
