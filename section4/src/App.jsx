import { useEffect, useState } from "react";
import useSWR from "swr";
import useTime from "./useTime.js";
function App() {
  const fetcher = (...args) => fetch(...args).then((res) => res.json());
  const adviceURL = "https://api.adviceslip.com/advice";

  const {
    data,
    error,
    isValidating,
    mutate: getAdvice,
  } = useSWR(adviceURL, fetcher);

  const advice = data?.slip?.advice;
  const currentTime = useTime();

  return (
    <main>
      <h1>Advice App</h1>
      <p>{currentTime}</p>
      <p>{isValidating ? "Loading..." : advice}</p>
      <button disabled={isValidating} onClick={getAdvice}>
        Get Advice
      </button>
    </main>
  );
}

export default App;
