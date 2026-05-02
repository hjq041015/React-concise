import { useEffect, useState } from "react";

export default function useGeolocation() {
  const [state, setState] = useState("Get Current Weather");

  function getPosition() {
    return new Promise((resolve, reject) => {
      const geolocation = navigator.geolocation;

      setState("Loading...");

      if (!geolocation) {
        reject(new Error("Geolocation is not supported by your browser"));
        return;
      }
      geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          resolve({ latitude, longitude });
          setState("Get Forecast Weather");
        },
        (error) => {
          reject(error);
          alert(error.message);
          console.log(error);
          setState(error.message);
        },
      );
    });
  }

  return { getPosition, state };
}
