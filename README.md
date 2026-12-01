# 🌦️ WeatherNow – Full Stack Weather Forecast Application

WeatherNow is a full-stack weather forecasting application that provides real-time weather information and upcoming forecasts for cities around the world.

## 🚀 Features

- Current weather information
- City-based weather search
- 24-hour weather forecast
- 5-day weather forecast
- Temperature, humidity, wind speed and pressure
- Rain probability
- Dark mode and light mode
- Responsive user interface
- Weather icons and descriptions

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

**Backend**
- Java
- Spring Boot
- Spring Web
- REST API

**Database**
- MySQL

**External API**
- OpenWeather API

## 🏗️ Project Architecture

React.js Frontend → Spring Boot REST API → OpenWeather API

MySQL is used for application data persistence where applicable.

## ⚙️ How to Run

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/WeatherNow.git
```

### 2. Start the backend

- Open `weather-backend` in Eclipse or your preferred Java IDE.
- Configure MySQL credentials.
- Configure your OpenWeather API key through environment variables.
- Run the Spring Boot application.

### 3. Start the frontend

```bash
cd weather-frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 🔐 Configuration

Configure the following environment variables before running the backend:

- `OPENWEATHER_API_KEY`
- `DB_PASSWORD`

Never commit API keys, passwords or other credentials.

## 👨‍💻 Developer

Sanket Turamari

GitHub: https://github.com/sanket-turamari
