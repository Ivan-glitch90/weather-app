import { useState } from "react";
import SearchBar from "./components/SearchBar";
import { getWeather } from "./services/weatherService";
import CurrentWeather from "./components/CurrentWeather";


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


  const handleSearch = async (city) => {
    setIsLoading(true);
    setError("");
    try {
      const data = await getWeather(city);
      setWeather(data);
    }
    catch (err) {
      console.error(err);
      setError(getErrorMessage(err));
      setWeather(null);
    }
    finally {
      setIsLoading(false);
    }


  };


  return (
    <main>
      <h1>Forecast App</h1>
      <SearchBar onSearch={handleSearch} />
      <button
        type="button"
        onClick={() => setIsCelsius(!isCelsius)}
      >
        {isCelsius ? "Celsius" : "Fahrenheit"}
      </button>

      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {weather && <CurrentWeather weather={weather} isCelsius={isCelsius} />}

    </main>
  );
}

export default App;