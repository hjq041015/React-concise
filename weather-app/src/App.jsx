import Container from "./components/Container";
import Forecast from "./components/Forecast";
import Home from "./components/Home";
import useGeolocation from "./hooks/useGeolocation.js";
import { useState } from "react";
import { Activity } from "react";

function App() {
  const { getPosition, state } = useGeolocation();
  const [isHome, setIsHome] = useState(true);

  return (
    <Container>
      <Activity mode={isHome ? "visible" : "hidden"}>
        <Home getPosition={getPosition} state={state} setIsHome={setIsHome} />
      </Activity>
      <Activity mode={isHome ? "hidden" : "visible"}>
        <Forecast
          getPosition={getPosition}
          state={state}
          setIsHome={setIsHome}
        />
      </Activity>
    </Container>
  );
}

export default App;
