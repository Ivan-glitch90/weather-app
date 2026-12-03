import { useState } from "react";
import SearchBar from "./components/SearchBar";
import { getWeather } from "./services/weatherService";
import CurrentWeather from "./components/CurrentWeather";
import { getForecast } from "./services/weatherService";
import { getDailyForecast } from "./utils/getDailyForecast";
import Forecast from "./components/Forecast";
import "./styles/App.css";

const getErrorMessage = (err) => {
  if (err.status === 404) { return "City not found. Please check the spelling." };
  if (err.status === 401) { return "The weather service isn't set up correctly. Please try again later." };
  if (err.status === 429) { return "Too many searches, wait a moment." };
  if (err.status === undefined) { return "Can't connect. Check your internet." };

  return ("Something went wrong please try again");
};


function App() {
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [isCelsius, setIsCelsius] = useState(false);
  const [forecast, setForecast] = useState(null);


  const handleSearch = async (city) => {
    setIsLoading(true);
    setError("");
    try {
      const data = await getWeather(city);
      setWeather(data);
      const forecastData = await getForecast(city);
      setForecast(getDailyForecast(forecastData.list));

    }
    catch (err) {
      console.error(err);
      setError(getErrorMessage(err));
      setWeather(null);
      setForecast(null);
    }
    finally {
      setIsLoading(false);
    }


  };


  return (
    <>
      <header className="app-header">
        <h1>Forecast App</h1>
      </header>

      <main>
        <div className="controls">
          <SearchBar onSearch={handleSearch} />
          <button className="unit-toggle"
            type="button"
            onClick={() => setIsCelsius(!isCelsius)}
          >
            {isCelsius ? "Celsius" : "Fahrenheit"}
          </button>
        </div>


        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {weather && <CurrentWeather weather={weather} isCelsius={isCelsius} />}
        {forecast && <Forecast forecast={forecast} isCelsius={isCelsius} />}


      </main>
    </>
  );
}

export default App;


