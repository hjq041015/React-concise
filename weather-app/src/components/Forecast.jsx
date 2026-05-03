import {
  Fab,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import Avatar from "@mui/material/Avatar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { forecastWeatherFetcher } from "../utils/fetcher.js";
import useSWR from "swr";

// Weather forecast
// https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}

function Forecast({ setIsHome, position }) {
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

  const fabStyle = {
    position: "fixed",
    bottom: 16,
    right: 16,
  };

  return (
    <>
      <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
        {filteredForecastDataList?.map((weatherForecast) => (
          <ListItem key={weatherForecast.id}>
            <ListItemAvatar>
              <Avatar>
                <img width={48} src={weatherForecast.weatherIcon} alt="" />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={weatherForecast.weather}
              secondary={weatherForecast.date.split(" ")[0]}
            />
            <span>
              {Math.floor(weatherForecast.min)}&deg;/
              {Math.ceil(weatherForecast.max)}
              &deg;
            </span>
          </ListItem>
        ))}
      </List>

      <Fab
        sx={fabStyle}
        color="primary"
        aria-label="add"
        onClick={() => setIsHome(true)}
      >
        <ArrowBackIcon />
      </Fab>
    </>
  );
}
export default Forecast;
