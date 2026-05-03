export default function Welcome({ isMutating }) {
  return <h2>{isMutating ? "Loading..." : "Welcome To My Weather App"}</h2>;
}
