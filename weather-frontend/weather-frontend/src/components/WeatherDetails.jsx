
import React from "react";

function WeatherDetails({ weather }) {

    if (!weather) return null;

    return (
        <div className="weather-details">

            <div className="detail-card">
                <h3>Feels Like</h3>
                <p>{weather.feelsLike}°C</p>
            </div>

            <div className="detail-card">
                <h3>Humidity</h3>
                <p>{weather.humidity}%</p>
            </div>

            <div className="detail-card">
                <h3>Wind Speed</h3>
                <p>{weather.windSpeed} m/s</p>
            </div>

            <div className="detail-card">
                <h3>Pressure</h3>
                <p>{weather.pressure} hPa</p>
            </div>

        </div>
    );
}

export default WeatherDetails;
