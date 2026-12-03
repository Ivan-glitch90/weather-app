import ForecastDay from "./ForecastDay";

function Forecast({ forecast, isCelsius }) {
    return (
        <section>
            <h2>5-Day Forecast</h2>
            <ul>
                {forecast.map((day) => <ForecastDay key={day.dt} day={day} isCelsius={isCelsius} />)}
            </ul>
        </section>
    );
}

export default Forecast;