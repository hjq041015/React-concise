import useSWRMutation from "swr/mutation";
import feacher from "../utils/fetcher.js";
export default function useCurrentWeather(getPosition) {
  const API_URL = import.meta.env.VITE_API_URL;
  const API_KEY = import.meta.env.VITE_API_KEY;

  const { trigger, data, error, isMutating } = useSWRMutation(API_URL, feacher);

  async function getCurrentWeather() {
    const position = await getPosition();
    const { latitude: lat, longitude: lon } = position;
    trigger({ path: "weather", lat, lon, API_KEY });
  }

  return { data, isMutating, getCurrentWeather, error };
}
