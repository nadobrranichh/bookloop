import {
  Box,
  Button,
  Container,
  Grid,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link as RouterLink } from "react-router";

export default function BookDetail() {
  const details = [
    { label: "Genre", value: "Genre" },
    { label: "Language", value: "Language" },
    { label: "Year", value: "Year" },
  ];

  const isOwner = false;
  const [isEditing, setIsEditing] = useState(false);

  return (
    <Container sx={{ flexDirection: "column" }}>
      <Link
        component={RouterLink}
        to=".."
        sx={{ alignSelf: "start", py: 2, textDecoration: "none" }}
      >
        - Go back
      </Link>
      <Grid container spacing={{ xs: 3, md: 6 }} sx={{ width: "100%" }}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box
            component="img"
            sx={{
              display: "block",
              width: "100%",
              aspectRatio: "2 / 3",
              objectFit: "cover",
              borderRadius: 3,
              bgcolor: "primary.main",
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 8 }}>
          <Stack spacing={2}>
            {isEditing ? (
              <>
                <TextField defaultValue="Book Title" />
                <TextField defaultValue="Book Author" />
              </>
            ) : (
              <>
                <Typography variant="h4" component="h1">
                  Book Title
                </Typography>
                <Typography variant="h6" sx={{ color: "text.secondary" }}>
                  Book Author
                </Typography>
              </>
            )}

            {details.map((detail) => (
              <Box
                sx={{
                  color: "text.secondary",
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography>{detail.label}</Typography>
                {isEditing ? (
                  <TextField size="small" defaultValue={detail.value} />
                ) : (
                  <Typography>{detail.value}</Typography>
                )}
              </Box>
            ))}

            <Typography variant="h6" sx={{ color: "text.secondary" }}>
              Owner: Book Owner (book@owner.com)
            </Typography>
            {isOwner && (
              <Grid container spacing={2}>
                <Grid size={6}>
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="contained"
                    sx={{ width: "100%" }}
                  >
                    Edit
                  </Button>
                </Grid>
                <Grid size={6}>
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="contained"
                    color="error"
                    sx={{ width: "100%" }}
                  >
                    Delete
                  </Button>
                </Grid>
              </Grid>
            )}
            {!isOwner && <Button variant="contained">Offer swap</Button>}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
}
