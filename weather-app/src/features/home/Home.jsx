import { Button } from "@mui/material";
import Day from "./Day.jsx";
import styles from "./CurrentWeather.module.css";
import { useState } from "react";
import Welcome from "@/ui/Welcome.jsx";
import useCurrentWeather from "@/hooks/useCurrentWeather.js";
import CurrentWeather from "./CurrentWeather.jsx";

function Home({ getPosition, state, setIsHome }) {
  const { data, isMutating, getCurrentWeather } =
    useCurrentWeather(getPosition);

  if (data) {
    return <CurrentWeather data={data} state={state} setIsHome={setIsHome} />;
  }

  return (
    <section className={styles.section}>
      <Welcome isMutating={isMutating} />
      <Button
        disabled={isMutating}
        onClick={getCurrentWeather}
        variant="contained"
        size="large"
      >
        {state}
      </Button>
    </section>
  );
}
export default Home;
