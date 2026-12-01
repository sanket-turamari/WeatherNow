
import React from "react";

function CurrentWeather({ weather }) {

    if (!weather) return null;

    return (
        <div className="weather-card">

            <h2>
                {weather.city}, {weather.country}
            </h2>

            <h1 className="temperature">
                {weather.temperature}°C
            </h1>

            <p className="weather-description">
                {weather.description}
            </p>

        </div>
    );
}

export default CurrentWeather;
