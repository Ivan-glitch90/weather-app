import { useState } from "react";
import SearchBar from "./components/SearchBar";
import { getWeather } from "./services/weatherService";
import CurrentWeather from "./components/CurrentWeather"
import { formatTemp } from "./utils/formatTemp";
console.log(formatTemp(12.4, true), formatTemp(12.4, false));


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

      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {weather && <CurrentWeather weather={weather} />}

    </main>
  );
}

export default App;