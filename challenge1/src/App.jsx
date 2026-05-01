import { useState } from "React";
import "./App.css";
import AppInput from "./AppInput.jsx";
import TextColor from "./TextColor.jsx";
import TogglePurple from "./TogglePurple.jsx";

function App() {
  const [isPurple, setIsPurple] = useState(false);
  const [textColor, setTextColor] = useState("");
  const [circleSize, setCircleSize] = useState(150);
  const [circleRotate, setCircleRotate] = useState(0);

  const circlestyles = {
    height: `${circleSize}px`,
    width: `${circleSize}px`,
    lineHeight: `${circleSize}px`,
    transform: `rotate(${circleRotate}deg)`,
  };

  const circleClass = `${isPurple ? "purple" : ""} ${textColor}`;

  return (
    <main>
      <TogglePurple value={isPurple} setState={setIsPurple}>
        Purple
      </TogglePurple>

      <TextColor value={textColor} setState={setTextColor}>
        Text Color
      </TextColor>

      <AppInput type="number" value={circleSize} setState={setCircleSize}>
        Circle Size
      </AppInput>

      <AppInput type="number" value={circleRotate} setState={setCircleRotate}>
        Circle Rotate
      </AppInput>
      <div className={`circle ${circleClass}`} style={circlestyles}>
        Hi!
      </div>
    </main>
  );
}

export default App;
