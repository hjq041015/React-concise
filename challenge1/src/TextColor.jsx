function TextColor({ children, value, setState }) {
  return (
    <label>
      {children}
      <select value={value} onChange={(event) => setState(event.target.value)}>
        <option value="">
          White
        </option>
        <option value="text-black">Black</option>
        <option value="text-orange">Orange</option>
      </select>
    </label>
  );
}

export default TextColor;
