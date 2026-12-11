import { Box, Card, Typography } from "@mui/material";
import { Link } from "react-router";

export default function BookItem() {
  return (
    <Link to="/" style={{ textDecoration: "none" }}>
      <Card
        sx={{
          cursor: "pointer",
          transition: "all 0.3s ease",
          "&:hover": {
            scale: "102%",
            boxShadow: 6,
          },
        }}
      >
        <Box
          sx={{
            bgcolor: "primary.main",
            height: "15rem",
            color: "primary.contrastText",
          }}
        >
          book cover
        </Box>
        <Box sx={{ p: 2 }}>
          <Typography variant="h6">Book title</Typography>
          <Typography>Author: Book Author</Typography>
        </Box>
      </Card>
    </Link>
  );
}
