import { Fab, List } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import useForecastWeather from "@/hooks/useForecastWeather.js";
import ForecastListItem from "./ForecastListItem.jsx";
import FloatButton from "@/ui/FloatButton.jsx";

// Weather forecast
// https://api.openweathermap.org/data/2.5/forecast?lat={lat}&lon={lon}&appid={API key}

function Forecast({ setIsHome, position }) {
  const { filteredForecastDataList } = useForecastWeather(position);

  function handleGoBack() {
    setIsHome(true);
  }

  return (
    <>
      <List sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}>
        {filteredForecastDataList?.map((weatherForecast) => (
          <ForecastListItem
            key={weatherForecast.id}
            weatherForecast={weatherForecast}
          />
        ))}
      </List>
      <FloatButton onClick={handleGoBack}>
        <ArrowBackIcon />
      </FloatButton>
    </>
  );
}
export default Forecast;
