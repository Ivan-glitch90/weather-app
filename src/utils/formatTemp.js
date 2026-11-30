const toFahrenheit = (celsius) => celsius * 9 / 5 + 32;

export const formatTemp = (celsius, isCelsius) => {
    if (isCelsius) {
        return `${Math.round(celsius)}°C`
    }

    const fahrenheit = toFahrenheit(celsius);
    return `${Math.round(fahrenheit)}°F`;
};

