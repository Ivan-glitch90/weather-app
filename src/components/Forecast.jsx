function Forecast({ forecast }) {
    return (
        <section>
            <h2>5-Day Forecast</h2>
            <ul>
                {forecast.map((day) => <li key={day.dt}>{day.dt_txt}</li>)}
            </ul>
        </section>
    );
}

export default Forecast;