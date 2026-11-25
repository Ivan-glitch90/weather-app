const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

export const getWeather = async (city)=>{
    const cityWeather = encodeURIComponent(city);
    const response = await fetch(`${BASE_URL}/weather?q=${cityWeather}&units=metric&appid=${API_KEY}`); // i know this is working :)
    
    if(!response.ok){
        throw new Error(`Request Failed: ${response.status}`);
    };
    const data = await response.json();

    return data;




};

getWeather("Londonnnnn").then((data) => console.log(data));