function CurrentWeather({ weather }) {
    // TODO 1: get the icon code. Careful, weather.weather is an ARRAY (drill #3!)
    const iconCode = weather.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    return (
        <section>
            <h2>{weather.name}</h2>
            <img src={iconUrl} alt={weather.weather[0].description} />
            <p>{Math.round(weather.main.temp)}°C</p>
            <p>{weather.weather[0].description}</p>
            <p>Feels like: {Math.round(weather.main.feels_like)}°C</p>
            <p>Humidity: {weather.main.humidity}%</p>
            <p>Wind: {weather.wind.speed} m/s</p>
        </section>
    );
}

export default CurrentWeather;