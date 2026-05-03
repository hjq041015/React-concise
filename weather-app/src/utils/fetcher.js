export async function currentWeatherFetcher(url, { arg }) {
  const { path, lat, lon, API_KEY } = arg;
  const response = await fetch(
    `${url}/${path}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
  );
  return response.json();
}

export async function forecastWeatherFetcher(...args) {
  const response = await fetch(...args);
  return response.json();
}
