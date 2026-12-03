import { formatTemp } from "../utils/formatTemp";
import { formatSpeed } from "../utils/formatSpeed";

function CurrentWeather({ weather, isCelsius }) {

    const iconCode = weather.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    return (
        <section className="current-weather">
            <h2>{weather.name}</h2>
            <img src={iconUrl} alt={weather.weather[0].description} />
            <p className="temp">{formatTemp(weather.main.temp, isCelsius)}</p>
            <p>{weather.weather[0].description}</p>
            <p>Feels like: {formatTemp(weather.main.feels_like, isCelsius)}</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {formatSpeed(weather.wind.speed, isCelsius)}</p>
        </section>
    );
}

export default CurrentWeather;