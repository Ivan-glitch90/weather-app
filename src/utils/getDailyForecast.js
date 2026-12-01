export const getDailyForecast = (list) => {
    return list.filter((item) => item.dt_txt.includes("12:00:00"));
};