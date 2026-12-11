import { Link, Box, Typography, Stack } from "@mui/material";
import { Link as RouterLink } from "react-router";
import { useUserStore } from "../store/useUserStore";

export default function Header() {
  const { user } = useUserStore();
  const isAdmin = user.role === "ADMIN";
  return (
    <Box
      component="header"
      sx={{
        height: 80,
        bgcolor: "primary.main",
        color: "primary.contrastText",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 3,
        mb: 5,
      }}
    >
      <Link component={RouterLink} color="primary.contrastText" to="/books">
        <Typography variant="h5">BookLoop</Typography>
      </Link>

      <Stack direction={"row"} sx={{ alignItems: "center" }} spacing={3}>
        <Link component={RouterLink} color="primary.contrastText" to="/books">
          Books
        </Link>
        <Link
          component={RouterLink}
          color="primary.contrastText"
          to="/me/books"
        >
          My Books
        </Link>
        {isAdmin && (
          <Link component={RouterLink} color="primary.contrastText" to="/admin">
            Admin
          </Link>
        )}
        <Box
          sx={{
            bgcolor: "primary.contrastText",
            height: "2.5rem",
            borderRadius: "50%",
            aspectRatio: "1 / 1",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography color="primary">
            {user.name?.slice(0, 1).toUpperCase()}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
