import { Fab } from "@mui/material";

function FloatButton({ children, onClick }) {
  const fabStyle = {
    position: "fixed",
    bottom: 16,
    right: 16,
  };

  return (
    <Fab sx={fabStyle} color="primary" aria-label="add" onClick={onClick}>
      {children}
    </Fab>
  );
}
export default FloatButton;
