package weather_backend.service;


import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import tools.jackson.databind.JsonNode;
import weather_backend.dto.WeatherResponse;

@Service
public class WeatherService {

    @Value("${weather.api.key}")
    private String apiKey;

    @Value("${weather.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public WeatherResponse getCurrentWeather(String city) {

        String url = UriComponentsBuilder
                .fromUriString(apiUrl)
                .queryParam("q", city)
                .queryParam("appid", apiKey)
                .queryParam("units", "metric")
                .build()
                .toUriString();

        JsonNode response = restTemplate.getForObject(
                url, JsonNode.class);

        // Extract data from JSON
        String cityName = response.path("name").asText();
        String country = response.path("sys").path("country").asText();

        double temperature = response.path("main").path("temp").asDouble();
        double feelsLike = response.path("main").path("feels_like").asDouble();

        int humidity = response.path("main").path("humidity").asInt();

        String description = response.path("weather")
                .path(0).path("description").asText();

        double windSpeed = response.path("wind").path("speed").asDouble();

        int pressure = response.path("main").path("pressure").asInt();

        return new WeatherResponse(
                cityName,
                country,
                temperature,
                feelsLike,
                humidity,
                description,
                windSpeed,
                pressure
        );
    }

	public JsonNode getHourlyForecast(String city) {
	    String forecastUrl = "https://api.openweathermap.org/data/2.5/forecast";
	    String url = UriComponentsBuilder
	            .fromUriString(forecastUrl)
	            .queryParam("q", city)
	            .queryParam("appid", apiKey)
	            .queryParam("units", "metric")
	            .build()
	            .toUriString();
	    return restTemplate.getForObject(url, JsonNode.class);
}

}
