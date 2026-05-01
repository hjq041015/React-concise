function AppInput({ type, value, className, setSatate }) {
  return (
    <input
      type={type}
      value={value}
      className={className}
      onChange={(event) => setSatate(event.target.value)}
    />
  );
}

export default AppInput;
