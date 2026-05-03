import Container from "@/ui/Container.jsx";
import Forecast from "@/features/forecast/Forecast.jsx";
import Home from "@/features/home/Home.jsx";
import useGeolocation from "@/hooks/useGeolocation.js";
import { useState } from "react";
import { Activity } from "react";

function App() {
  const { getPosition, state, position } = useGeolocation();
  const [isHome, setIsHome] = useState(true);

  return (
    <Container>
      <Activity mode={isHome ? "visible" : "hidden"}>
        <Home getPosition={getPosition} state={state} setIsHome={setIsHome} />
      </Activity>
      <Activity mode={isHome ? "hidden" : "visible"}>
        <Forecast position={position} setIsHome={setIsHome} />
      </Activity>
    </Container>
  );
}

export default App;
