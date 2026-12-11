import { Box, Card, Typography } from "@mui/material";
import { Link } from "react-router";
import type { PartialBook } from "../types";

export default function BookItem({ book }: { book: PartialBook }) {
  return (
    <Link to={`/books/${book.id}`} style={{ textDecoration: "none" }}>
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
          <Typography variant="h6">{book.title}</Typography>
          <Typography>Author: {book.author}</Typography>
        </Box>
      </Card>
    </Link>
  );
}
