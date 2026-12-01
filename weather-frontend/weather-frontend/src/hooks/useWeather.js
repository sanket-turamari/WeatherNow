
import { useState } from "react";

import {
    getCurrentWeather,
    getWeatherForecast
} from "../services/weatherService";

import { processDailyForecast } from "../utils/forecastUtils";

function useWeather() {

    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [forecast, setForecast] = useState([]);
    const [dailyForecast, setDailyForecast] = useState([]);

    const searchWeather = async () => {

        if (!city.trim()) {
            setError("Please enter a city name");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const currentData = await getCurrentWeather(city);
            const forecastData = await getWeatherForecast(city);

            setWeather(currentData);

            // Next 24 hours (8 entries at 3-hour intervals)
            setForecast(forecastData.list.slice(0, 8));

            // Five-day forecast
            setDailyForecast(processDailyForecast(forecastData));

        } catch (err) {

            console.error("Weather API Error:", err);

            setError("Unable to fetch weather. Please check the city name.");

            setWeather(null);
            setForecast([]);
            setDailyForecast([]);

        } finally {
            setLoading(false);
        }
    };

    return {
        city,
        setCity,
        weather,
        loading,
        error,
        forecast,
        dailyForecast,
        searchWeather
    };
}

export default useWeather;
