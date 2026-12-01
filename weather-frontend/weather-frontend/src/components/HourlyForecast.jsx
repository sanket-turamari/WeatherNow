
import React from "react";

function HourlyForecast({ forecast }) {

    if (!forecast || forecast.length === 0) return null;

    return (
        <div className="forecast-section">

            <h2>24-Hour Weather Forecast</h2>

            <div className="forecast-container">

                {forecast.map((item, index) => (

                    <div className="forecast-card" key={item.dt}>

                        <h3>
                            {index === 0
                                ? "Next"
                                : new Date(item.dt * 1000).toLocaleTimeString(
                                    [],
                                    { hour: "numeric", minute: "2-digit" }
                                )}
                        </h3>

                        <h2>{Math.round(item.main.temp)}°C</h2>

                        <p>{item.weather[0].description}</p>

                        <p>🌧️ {Math.round(item.pop * 100)}% Rain</p>

                        <p>💧 {item.main.humidity}% Humidity</p>

                        <p>💨 {item.wind.speed} m/s</p>

                    </div>

                ))}

            </div>
        </div>
    );
}

export default HourlyForecast;
