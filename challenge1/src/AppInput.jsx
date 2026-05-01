function AppInput({ children, type, value, setState }) {
  return (
    <label>
      {children}
      <input
        type={type}
        value={value}
        onChange={(event) => setState(event.target.value)}
      />
    </label>
  );
}

export default AppInput;
