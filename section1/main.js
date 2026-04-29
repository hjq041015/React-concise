function App() {
  const [userName, setUerName] = React.useState("");
  const [password, setPassword] = React.useState("");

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
    setUerName("");
    setPassword("");
  }

  return (
    <main>
      <h2>Login Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={userName}
          className={userNameClass}
          onChange={(event) => setUerName(event.target.value)}
        />
        <br />
        <input
          type="password"
          value={password}
          className={passwordClass}
          onChange={(event) => setPassword(event.target.value)}
        />
        <br />
        <button>Login</button>
      </form>
    </main>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
