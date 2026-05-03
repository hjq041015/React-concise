import useSWR from "swr";
import { forecastWeatherFetcher } from "@/utils/fetcher.js";

export default function useForecastWeather(position) {
  const API_URL = import.meta.env.VITE_API_URL;
  const API_KEY = import.meta.env.VITE_API_KEY;

  const lat = position?.latitude;
  const lon = position?.longitude;

  const { data, error } = useSWR(
    `${API_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    forecastWeatherFetcher,
  );

  const filteredForecastDataList = data?.list
    .map((forecast) => {
      return {
        id: forecast.dt,
        weatherIcon: `https://openweathermap.org/img/wn/${forecast.weather[0].icon}@2x.png`,
        min: forecast.main.temp_min,
        max: forecast.main.temp_max,
        weather: forecast.weather[0].main,
        date: forecast.dt_txt,
      };
    })
    .filter((forecast) => forecast.date.includes("12:00:00"))
    .filter((forecast) => {
      const today = new Date().getDate();
      const forecastDate = new Date(forecast.date).getDate();
      return today !== forecastDate;
    });

  return { filteredForecastDataList, error };
}
