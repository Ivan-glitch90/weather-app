# Forecast App

Forecast App shows the current weather and a 5-day forecast for any city you search.

**Live demo:** https://ivan-weather-app.netlify.app

## Features
- Search for any city
- Shows the current weather: temperature, feels like, humidity, wind, and conditions
- Shows a 5-day forecast for the city
- Clear error messages for users: city not found, too many requests in a short time, API key invalid or not active, and connection problems or unexpected errors
- A button to switch between °F and °C (wind switches between mph and m/s too)
- Responsive layout for phones, tablets, and desktop

## Built with
- **React**: builds the UI from components and re-renders the screen when state changes
- **Vite**: development server and build tool
- **OpenWeatherMap API**: provides the weather and forecast data
- **CSS**: styling, layout (flexbox), hover transitions, and a mobile media query
- **Netlify**: hosting and automatic deploys from GitHub

## Getting started
1. Clone the repo
2. Run `npm install`
3. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
4. Create a `.env` file in the project root with: `VITE_WEATHER_API_KEY=your_key_here`
5. Run `npm run dev`

## How the code is organized
- `src/components/`
  - `SearchBar.jsx`: the input and Search button. Sends the city up to App when the user presses Enter or clicks Search.
  - `CurrentWeather.jsx`: displays the current weather.
  - `Forecast.jsx`: displays the 5-day forecast section and creates one card per day.
  - `ForecastDay.jsx`: displays a single day's card. It receives that day's data as props from Forecast.
- `src/services/weatherService.js`: fetches the current weather and forecast data from the API.
- `src/utils/`
  - `formatTemp.js`: formats temperatures and converts Celsius to Fahrenheit.
  - `formatSpeed.js`: formats wind speed and converts meters per second to mph.
  - `getDailyForecast.js`: filters the 40 forecast entries (one every 3 hours) down to one per day.
- `src/styles/`: CSS rules for colors, layout, and effects.

## How the data flows
All the main state lives in `App.jsx`. When the user searches, `SearchBar` sends the city **up** to App through the `onSearch` prop. App calls `weatherService`, which fetches the data and returns it to App. App saves the data in state and passes it **down** as props to `CurrentWeather` and `Forecast`, and Forecast passes each day down to `ForecastDay`.

## Design decisions
- The app was designed and built in North America, so the default unit is Fahrenheit, with an option to switch to Celsius.
- Unit conversion happens on screen with small helper functions instead of making another API call. Switching units is instant and doesn't use extra requests.
- One toggle controls both temperature and wind speed, for a clean, simple experience. Users who want °F usually want mph too.

## Known limitations
- The daily forecast cards use the 12:00 UTC reading for each day. For US cities, that's early morning local time (about 4 AM in Seattle), so the temperatures may be lower than the daytime high.
- The API key is stored in a `VITE_` environment variable, so it's included in the JavaScript sent to the browser and can be seen in DevTools. This is acceptable for a learning project (free key, rate-limited, can be regenerated). In production, I would move the API calls to a Netlify serverless function so the key stays on the server.