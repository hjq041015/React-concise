import { Button } from "@mui/material";
import Day from "./Day";
import styles from "./CurrentWeather.module.css";

function CurrentWeather({ data, getCurrentWeather, state, setIsHome }) {
  return (
    <section className={styles.section}>
      <Day
        temperature={{ max: data.main.temp_max, min: data.main.temp_min }}
        iconCode={data.weather[0].icon}
      />
      <Button onClick={() => setIsHome(false)} variant="contained" size="large">
        {state}
      </Button>
    </section>
  );
}
export default CurrentWeather;
