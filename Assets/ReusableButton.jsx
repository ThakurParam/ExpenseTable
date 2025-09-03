import { Button } from "@mui/material";

export default function ReusableButton({ onClick, Name }) {
  return (
    <>
      <Button
      onClick={onClick}
        sx={{
          border: "2px solid purple",
          textDecoration: "none",
          textTransform: "none",
          color: "purple",
          borderRadius: "20px",
          fontWeight: 600,
          px: 2,
          py: 1,
        }}
      >
{Name}      </Button>
    </>
  );
}
