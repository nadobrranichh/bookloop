import { Box, Button, Container, Grid, Typography } from "@mui/material";
import BookItem from "../components/BookItem";
import { useState } from "react";
import AddBookForm from "../components/AddBookForm";
import Modal from "../components/Modal";

export default function UserBooks() {
  const [isAdding, setIsAdding] = useState(false);

  return (
    <Container
      sx={{ flexDirection: "column", alignItems: "start", gap: "2rem" }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          width: "100%",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography variant="h4">My Books</Typography>
          <Typography>Browse through books you've added</Typography>
        </Box>
        <Button onClick={() => setIsAdding(true)} variant="contained">
          + Add
        </Button>
      </Box>

      <Grid container spacing={4} sx={{ width: "100%" }}>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <BookItem />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <BookItem />
        </Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <BookItem />
        </Grid>
      </Grid>

      <Modal open={isAdding} onClose={() => setIsAdding(false)}>
        <AddBookForm />
      </Modal>
    </Container>
  );
}
