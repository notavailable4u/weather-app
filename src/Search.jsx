import { useEffect, useState } from "react";
import NoResultView from "./NoResultView";
import SearchForm from "./SearchForm";
import Loading from "./Loading";
import WeatherResults from "./WeatherResults";
import { fetchWeatherByQuery, mapWeatherResponse } from "./weatherApi";

const NOT_FOUND_ERROR = "We could not find that location. Try another city.";

/**
 * Handles weather searches and selects the correct view for the current search state.
 *
 * Fetching runs in an effect keyed on the latest search request and the
 * measurement system, so:
 * - a new search cancels the one still in flight (stale results never win), and
 * - switching units re-fetches the last searched city in the new units.
 *
 * @param {object} props Component props.
 * @param {"metric"|"imperial"} props.measurementSystem Active unit system.
 * @param {(message: string) => void} [props.onApiError] Callback for top-level API errors.
 * @returns {JSX.Element} The search experience for the current state.
 */
export default function Search({ measurementSystem, onApiError }) {
  // A new object per submit, so searching the same city twice still re-fetches.
  const [request, setRequest] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Records a new search request from the submitted form.
   *
   * @param {FormData} formData Submitted search form data.
   * @returns {void}
   */
  function search(formData) {
    // Set loading in the same update as the request, so there is never a
    // render with a request but no data and no loading state.
    setLoading(true);
    setError(null);
    setRequest({ query: formData.get("query") });
  }

  useEffect(() => {
    if (!request) {
      return undefined;
    }

    const controller = new AbortController();

    setLoading(true);
    setError(null);
    onApiError?.("");

    fetchWeatherByQuery(request.query, measurementSystem, {
      signal: controller.signal,
    })
      .then((apiResponse) => {
        if (!controller.signal.aborted) {
          setWeather(mapWeatherResponse(apiResponse));
        }
      })
      .catch((err) => {
        // A newer search or unit change replaced this one; ignore its outcome.
        if (controller.signal.aborted) {
          return;
        }
        const message =
          err?.message || "Something went wrong while loading the weather data.";
        setError(message);
        onApiError?.(message === NOT_FOUND_ERROR ? "" : message);
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [request, measurementSystem, onApiError]);

  if (!request) {
    return <SearchForm search={search} />;
  }

  if (error === NOT_FOUND_ERROR) {
    return <NoResultView search={search} />;
  }

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <SearchForm search={search} />;
  }

  return (
    <>
      <SearchForm search={search} />
      <WeatherResults weather={weather} />
    </>
  );
}
