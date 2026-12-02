import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createElement } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Search from "../Search";
import { fetchWeatherByQuery, mapWeatherResponse } from "../weatherApi";

vi.mock("../weatherApi", () => ({
  fetchWeatherByQuery: vi.fn(),
  mapWeatherResponse: vi.fn(),
}));

vi.mock("../WeatherResults", () => ({
  default: ({ weather }) => weather.cityName,
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

describe("search flow", () => {
  it("shows weather results after a successful city search", async () => {
    const apiResponse = { location: { cityName: "Chicago" } };
    const weather = { cityName: "Chicago" };
    fetchWeatherByQuery.mockResolvedValue(apiResponse);
    mapWeatherResponse.mockReturnValue(weather);

    render(createElement(Search, { measurementSystem: "metric" }));

    fireEvent.change(
      screen.getByPlaceholderText("Search for a city, e.g., New York"),
      { target: { value: "Chicago" } },
    );
    fireEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(await screen.findByText("Chicago")).toBeTruthy();
    expect(fetchWeatherByQuery).toHaveBeenCalledWith(
      "Chicago",
      "metric",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(mapWeatherResponse).toHaveBeenCalledWith(apiResponse);
  });

  it("reports an API error and returns to the search form", async () => {
    const onApiError = vi.fn();
    fetchWeatherByQuery.mockRejectedValue(new Error("Weather service unavailable"));

    render(
      createElement(Search, {
        measurementSystem: "metric",
        onApiError,
      }),
    );

    fireEvent.change(
      screen.getByPlaceholderText("Search for a city, e.g., New York"),
      { target: { value: "Chicago" } },
    );
    fireEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(
      await screen.findByPlaceholderText("Search for a city, e.g., New York"),
    ).toBeTruthy();
    expect(onApiError).toHaveBeenLastCalledWith("Weather service unavailable");
  });

  it("shows the no-result view when the location is not found", async () => {
    const onApiError = vi.fn();
    fetchWeatherByQuery.mockRejectedValue(
      new Error("We could not find that location. Try another city."),
    );

    render(
      createElement(Search, {
        measurementSystem: "imperial",
        onApiError,
      }),
    );

    fireEvent.change(
      screen.getByPlaceholderText("Search for a city, e.g., New York"),
      { target: { value: "Unknown Place" } },
    );
    fireEvent.click(screen.getByRole("button", { name: "Search" }));

    expect(await screen.findByText("No search result found!")).toBeTruthy();
    expect(fetchWeatherByQuery).toHaveBeenCalledWith(
      "Unknown Place",
      "imperial",
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(onApiError).toHaveBeenLastCalledWith("");
  });
});
