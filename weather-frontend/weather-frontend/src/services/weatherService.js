import axios from "axios";

const API_URL = "http://localhost:8081/api/weather";

export const getCurrentWeather = async (city) => {
    const response = await axios.get(`${API_URL}/current`, {
        params: {
            city: city
        }
    });

    return response.data;
};

export const getWeatherForecast = async (city) => {
    const response = await axios.get(`${API_URL}/forecast`, {
        params: {
            city: city
        }
    });

    return response.data;
};

