import { useState } from "react";
import "./App.css";
import AppInput from "./AppInput.jsx";
import AppButton from "./AppButton.jsx";

function App() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const userNameClass =
    userName.length > 0 && userName.length <= 2 ? "input-error" : "";
  const passwordClass =
    password.length > 0 && password.length <= 2 ? "input-error" : "";

  function handleSubmit(event) {
    event.preventDefault();
    if (userName.length > 2 || password.length > 2) {
      alert("Invalid username or password");
      return;
    }
    setUserName("");
    setPassword("");
  }

  return (
    <main>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <AppInput
          type="text"
          value={userName}
          className={userNameClass}
          setSatate={setUserName}
        />
        <br />
        <AppInput
          type="password"
          value={password}
          className={passwordClass}
          setSatate={setPassword}
        />
        <br />
        <AppButton>Login</AppButton>
        <AppButton>regist</AppButton>
      </form>
    </main>
  );
}

export default App;
