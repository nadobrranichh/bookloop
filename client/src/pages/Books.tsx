import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid,
  Pagination,
  TextField,
  Typography,
} from "@mui/material";
import BookItem from "../components/BookItem";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState, type FormEvent } from "react";
import { requestInit, sendRequest } from "../http";
import type { BooksResponse, PartialBook } from "../types";
import { useSearchParams } from "react-router";

export default function Books() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;
  const search = searchParams.get("search") ?? "";

  const [input, setInput] = useState(search);

  const { data, isPending, error } = useQuery({
    queryKey: ["books", { page, search }],
    queryFn: (): Promise<BooksResponse> => {
      const params = new URLSearchParams({ page: String(page), search });
      return sendRequest(`/books?${params}`, requestInit("GET", {}));
    },
    placeholderData: keepPreviousData,
  });

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearchParams({ search: input.trim(), page: "1" });
  };

  return (
    <Container sx={{ display: "flex", flexDirection: "column", gap: 4, pb: 4 }}>
      <Box>
        <Typography variant="h4">Books List</Typography>
        <Typography>
          Find your next read and swap it with other readers
        </Typography>
      </Box>

      <Box
        component="form"
        onSubmit={handleSearch}
        sx={{ display: "flex", gap: 2 }}
      >
        <TextField
          fullWidth
          label="Title or Author"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <Button type="submit" variant="contained" sx={{ px: 4 }}>
          Search
        </Button>
      </Box>

      {isPending && <CircularProgress sx={{ alignSelf: "center" }} />}
      {error && <Alert severity="error">{error.message}</Alert>}
      {data?.books.length === 0 && <Typography>Nothing found</Typography>}

      <Grid container spacing={4}>
        {data?.books.map((book: PartialBook) => (
          <Grid key={book.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <BookItem book={book} />
          </Grid>
        ))}
      </Grid>

      {data && data.totalPages > 1 && (
        <Pagination
          sx={{ alignSelf: "center" }}
          color="primary"
          count={data.totalPages}
          page={page}
          onChange={(_, value) =>
            setSearchParams({ search, page: String(value) })
          }
        />
      )}
    </Container>
  );
}
