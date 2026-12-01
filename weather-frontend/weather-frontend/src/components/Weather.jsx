import React, { useState } from "react";

import useWeather from "../hooks/useWeather";

import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";
import CurrentWeather from "./CurrentWeather";
import WeatherDetails from "./WeatherDetails";
import HourlyForecast from "./HourlyForecast";
import DailyForecast from "./DailyForecast";
import Welcome from "./Welcome";
import "../styles/Weather.css";

function Weather() {
  // Weather data and API logic
  const {
    city,
    setCity,
    weather,
    loading,
    error,
    forecast,
    dailyForecast,
    searchWeather,
  } = useWeather();

  // Theme management
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const toggleTheme = () => {
    const newTheme = !darkMode;

    setDarkMode(newTheme);
    localStorage.setItem("darkMode", newTheme);
  };

  return (
    <div
      className={`weather-container ${darkMode ? "dark-mode" : "light-mode"}`}
    >
      <div className="weather-header">
        <h1 className="app-title">WeatherNow</h1>

        <ThemeToggle darkMode={darkMode} toggleTheme={toggleTheme} />
      </div>
      <SearchBar
        city={city}
        setCity={setCity}
        searchWeather={searchWeather}
        loading={loading}
      />

      {!weather && !loading && !error && <Welcome />}

      {loading && (
        <p className="loading-message">Fetching weather information...</p>
      )}

      {error && <p className="error">{error}</p>}

      {weather && (
        <>
          <CurrentWeather weather={weather} />

          <WeatherDetails weather={weather} />

          <HourlyForecast forecast={forecast} />

          <DailyForecast dailyForecast={dailyForecast} />
        </>
      )}
    </div>
  );
}

export default Weather;
