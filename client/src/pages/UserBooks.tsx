import { Box, Button, Container, Grid, Typography } from "@mui/material";
import BookItem from "../components/BookItem";
import { useState } from "react";
import AddBookForm from "../components/AddBookForm";
import Modal from "../components/Modal";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { requestInit, sendRequest } from "../http";
import type { PartialBook } from "../types";

export default function UserBooks() {
  const [isAdding, setIsAdding] = useState(false);

  const { data, isPending } = useQuery({
    queryKey: ["books", "me"],
    queryFn: (): Promise<{ books: PartialBook[] }> =>
      sendRequest(`/me/books`, requestInit("GET", {})),
    placeholderData: keepPreviousData,
  });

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
        {!isPending &&
          data &&
          data.books.map((book) => (
            <Grid key={book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <BookItem book={book} />
            </Grid>
          ))}
      </Grid>

      <Modal open={isAdding} onClose={() => setIsAdding(false)}>
        <AddBookForm onDone={() => setIsAdding(false)} />
      </Modal>
    </Container>
  );
}
