import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchWeatherByQuery } from "../weatherApi.js";

const location = {
  latitude: 51.5072,
  longitude: -0.1276,
  timezone: "Europe/London",
  name: "London",
  country: "United Kingdom",
};

const weatherData = {
  current: { temperature_2m: 18 },
  daily: { time: ["2025-01-01"] },
  hourly: { time: ["2025-01-01T00:00"] },
};

const response = (body, ok = true) => ({
  ok,
  json: vi.fn().mockResolvedValue(body),
});

describe("fetchWeatherByQuery", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns location and weather data for a successful city search", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(response({ results: [location] }))
      .mockResolvedValueOnce(response(weatherData));
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetchWeatherByQuery("London", "metric")).resolves.toEqual({
      location: { cityName: "London", country: "United Kingdom" },
      weatherData,
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock.mock.calls[0][0]).toContain("name=London");
  });

  it("throws when the geocoding API fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response({}, false)));

    await expect(fetchWeatherByQuery("London", "metric")).rejects.toThrow(
      "We could not look up that location right now. Please try again.",
    );
  });

  it("throws when geocoding returns no results", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response({ results: [] })));

    await expect(fetchWeatherByQuery("Unknown", "metric")).rejects.toThrow(
      "We could not find that location. Try another city.",
    );
  });

  it("throws when the weather API fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(response({ results: [location] }))
        .mockResolvedValueOnce(response({}, false)),
    );

    await expect(fetchWeatherByQuery("London", "metric")).rejects.toThrow(
      "Weather data is unavailable right now. Please try again in a moment.",
    );
  });

  it("throws when the weather response is malformed", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(response({ results: [location] }))
        .mockResolvedValueOnce(response({ current: {}, daily: {} })),
    );

    await expect(fetchWeatherByQuery("London", "metric")).rejects.toThrow(
      "We received an unexpected weather response. Please try again.",
    );
  });

  it.each([
    [
      "metric",
      [
        "wind_speed_unit=kmh",
        "temperature_unit=celsius",
        "precipitation_unit=mm",
      ],
    ],
    [
      "imperial",
      [
        "wind_speed_unit=mph",
        "temperature_unit=fahrenheit",
        "precipitation_unit=inch",
      ],
    ],
  ])("uses %s units in the weather URL", async (units, expectedParams) => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(response({ results: [location] }))
      .mockResolvedValueOnce(response(weatherData));
    vi.stubGlobal("fetch", fetchMock);

    await fetchWeatherByQuery("London", units);

    const weatherUrl = fetchMock.mock.calls[1][0];
    expectedParams.forEach((param) => expect(weatherUrl).toContain(param));
  });
});
