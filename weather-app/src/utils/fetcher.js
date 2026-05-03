export default async function feacher(url, { arg }) {
  const { path, lat, lon, API_KEY } = arg;
  const response = await fetch(
    `${url}/${path}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
  );
  return response.json();
}
