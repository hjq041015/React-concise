function TogglePurple({ children, value, setState }) {
  return (
    <label>
      {children}
      <input
        type="checkbox"
        onChange={() => setState(!value)}
        checked={value}
      />
    </label>
  );
}

export default TogglePurple;
