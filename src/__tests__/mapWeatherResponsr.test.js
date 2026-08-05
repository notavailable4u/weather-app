import { describe, expect, it } from "vitest";

import { mapWeatherResponse } from "../weatherApi.js";

describe("mapWeatherResponse", () => {
  it("maps Open-Meteo data into the UI-friendly weather shape", () => {
    const response = {
      location: { cityName: "Chicago", country: "United States" },
      weatherData: {
        current: {
          time: "2025-01-15T12:00:00Z",
          temperature_2m: 21.6,
          apparent_temperature: 18.4,
          relative_humidity_2m: 73,
          wind_speed_10m: 12.7,
          precipitation: 0.4,
          weather_code: 61,
        },
        current_units: {
          wind_speed_10m: "km/h",
          precipitation: "mm",
        },
        daily: {
          time: ["2025-01-15", "2025-01-16", "2025-01-17"],
          temperature_2m_max: [25, 23, 20],
          temperature_2m_min: [14, 12, 9],
          weather_code: [61, 3, 0],
        },
        hourly: {
          time: [
            "2025-01-15T12:00:00Z",
            "2025-01-15T13:00:00Z",
            "2025-01-15T14:00:00Z",
          ],
          temperature_2m: [21.6, 22.1, 22.8],
          weather_code: [61, 3, 2],
        },
      },
    };

    expect(mapWeatherResponse(response)).toEqual({
      cityName: "Chicago",
      country: "United States",
      date: "Wednesday, Jan 15, 2025",
      temperatureCurrent: 22,
      weatherCode: 61,
      feelsLike: 18,
      humidity: 73,
      wind: 13,
      windMeasure: "km/h",
      precipitation: 0.4,
      precipitationMeasure: "mm",
      daysArray: ["Wed", "Thu", "Fri"],
      dailyHighArray: [25, 23, 20],
      dailyLowArray: [14, 12, 9],
      dailyWeathercodeArray: [61, 3, 0],
      dayNamesArray: ["Wednesday"],
      hourlyForecast: [
        { time: "2025-01-15T12:00:00Z", temperature: 21.6, weatherCode: 61 },
        { time: "2025-01-15T13:00:00Z", temperature: 22.1, weatherCode: 3 },
        { time: "2025-01-15T14:00:00Z", temperature: 22.8, weatherCode: 2 },
      ],
    });
  });
});
