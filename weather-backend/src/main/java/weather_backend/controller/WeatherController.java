
package weather_backend.controller;


import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import tools.jackson.databind.JsonNode;
import weather_backend.dto.WeatherResponse;
import weather_backend.service.WeatherService;


@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = "http://localhost:5173")
public class WeatherController {

    private final WeatherService weatherService;

    public WeatherController(WeatherService weatherService) {
        this.weatherService = weatherService;
    }

    @GetMapping("/current")
    public WeatherResponse getCurrentWeather(
            @RequestParam String city) {

        return weatherService.getCurrentWeather(city);
    }

	@GetMapping("/forecast")
	public JsonNode getForecast(@RequestParam String city) {
		return weatherService.getHourlyForecast(city);
}

}
