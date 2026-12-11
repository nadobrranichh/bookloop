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
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Link as RouterLink, useNavigate, useParams } from "react-router";
import { queryClient, requestInit, sendRequest } from "../http";
import { useUserStore } from "../store/useUserStore";

export default function BookDetail() {
  const params = useParams();
  const navigate = useNavigate();

  const { user } = useUserStore();
  const [isEditing, setIsEditing] = useState(false);

  const { data } = useQuery({
    queryKey: ["books", params.id],
    queryFn: () => sendRequest(`/books/${params.id}`, requestInit("GET", {})),
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: () =>
      sendRequest(`/books/${params.id}`, requestInit("DELETE", {})),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      navigate("/books");
    },
  });

  const details = [
    { label: "Genre", value: data && data.book.genre },
    { label: "Language", value: data && data.book.language },
    { label: "Year", value: data && data.book.year },
  ];

  const isOwner = data && data.book.user.email === user.email;

  return (
    <Container sx={{ flexDirection: "column" }}>
      <Link
        component={RouterLink}
        to=".."
        sx={{ alignSelf: "start", py: 2, textDecoration: "none" }}
      >
        - Go back
      </Link>
      {data && (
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
                    {data.book.title}
                  </Typography>
                  <Typography variant="h6" sx={{ color: "text.secondary" }}>
                    {data.book.author}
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
                Owner: {data.book.user.name} ({data.book.user.email})
              </Typography>
              {isOwner && (
                <Grid container spacing={2}>
                  <Grid size={6}>
                    <Button
                      onClick={() => setIsEditing(true)}
                      variant="contained"
                      sx={{ width: "100%" }}
                    >
                      {isEditing ? "Submit" : "Edit"}
                    </Button>
                  </Grid>
                  <Grid size={6}>
                    <Button
                      onClick={() => {
                        setIsEditing(false);
                        deleteMutate();
                      }}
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
      )}
    </Container>
  );
}
