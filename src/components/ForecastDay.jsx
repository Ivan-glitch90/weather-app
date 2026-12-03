import { formatTemp } from "../utils/formatTemp";

function ForecastDay({ day, isCelsius }) {
    const dayName = new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: "short" });
    const iconUrl = `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;

    return (
        <li className="forecast-card">
            <h3>{dayName}</h3>
            <img src={iconUrl} alt={day.weather[0].icon} />
            <p>{formatTemp(day.main.temp, isCelsius)}</p>
            <p>{day.weather[0].description}</p>
        </li>
    );
}

export default ForecastDay;