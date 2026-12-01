
import React from "react";

function DailyForecast({ dailyForecast }) {

    if (!dailyForecast || dailyForecast.length === 0) return null;

    return (
        <div className="daily-forecast-section">

            <h2>5-Day Weather Forecast</h2>

            <div className="daily-forecast-container">

                {dailyForecast.map((day, index) => (

                    <div className="daily-forecast-card" key={day.date}>

                        <h3>
                            {index === 0
                                ? "Today"
                                : new Date(day.date + "T12:00:00").toLocaleDateString(
                                    "en-US",
                                    { weekday: "long" }
                                )}
                        </h3>

                        <p className="forecast-date">{day.date}</p>

                        <img
                            src={`https://openweathermap.org/img/wn/${day.weather.icon}@2x.png`}
                            alt={day.weather.description}
                        />

                        <p className="daily-condition">
                            {day.weather.description}
                        </p>

                        <div className="daily-temperatures">

                            <span className="max-temp">
                                {Math.round(day.maxTemp)}°C
                            </span>

                            <span className="min-temp">
                                {Math.round(day.minTemp)}°C
                            </span>

                        </div>

                    </div>

                ))}

            </div>
        </div>
    );
}

export default DailyForecast;
