
export const processDailyForecast = (forecastData) => {

    const timezoneOffset = forecastData.city.timezone;

    const groupedData = {};

    forecastData.list.forEach((item) => {

        const localDate = new Date(
            (item.dt + timezoneOffset) * 1000
        ).toISOString().split("T")[0];

        const localHour = new Date(
            (item.dt + timezoneOffset) * 1000
        ).getUTCHours();

        if (!groupedData[localDate]) {

            groupedData[localDate] = {
                date: localDate,
                minTemp: item.main.temp,
                maxTemp: item.main.temp,
                weather: item.weather[0],
                closestHour: Math.abs(localHour - 12)
            };

        } else {

            const day = groupedData[localDate];

            day.minTemp = Math.min(day.minTemp, item.main.temp);
            day.maxTemp = Math.max(day.maxTemp, item.main.temp);

            const hourDifference = Math.abs(localHour - 12);

            if (hourDifference < day.closestHour) {
                day.weather = item.weather[0];
                day.closestHour = hourDifference;
            }
        }

    });

    return Object.values(groupedData).slice(0, 5);
};
