import {
  Box,
  Button,
  Container,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import BookItem from "../components/BookItem";

export default function Books() {
  return (
    <Container
      sx={{ flexDirection: "column", alignItems: "start", gap: "2rem" }}
    >
      <Box>
        <Typography variant="h4">Books List</Typography>
        <Typography>
          Find your next read and swap it with other readers
        </Typography>
      </Box>
      <Box sx={{ width: "100%" }}>
        <Typography>Filter by title or author name:</Typography>
        <Box sx={{ display: "flex", width: "100%", gap: "1rem" }}>
          <TextField label="Title or Author" sx={{ width: "100%" }} />
          <Button sx={{ px: "2rem" }} variant="contained">
            Search
          </Button>
        </Box>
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
    </Container>
  );
}
