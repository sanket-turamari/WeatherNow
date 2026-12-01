
import React from "react";

function Welcome() {

    return (
        <div className="welcome-section">

            <div className="welcome-icon">
                🌤️
            </div>

            <h2 id="hello">Welcome to WeatherNow!</h2>

            <p className="welcome-description">
                Your daily weather companion.
                Search for any city to explore current weather,
                hourly updates and upcoming forecasts.
            </p>

            <div className="welcome-features">

                <div className="welcome-feature">
                    <span>🌡️</span>
                    <h3>Current Weather</h3>
                    <p>Temperature and weather conditions</p>
                </div>

                <div className="welcome-feature">
                    <span>🕒</span>
                    <h3>Hourly Forecast</h3>
                    <p>Weather updates for the next 24 hours</p>
                </div>

                <div className="welcome-feature">
                    <span>📅</span>
                    <h3>5-Day Forecast</h3>
                    <p>Plan your upcoming days</p>
                </div>

            </div>

            <p className="welcome-hint">
                Enter a city name above to get started.
            </p>

        </div>
    );
}

export default Welcome;
