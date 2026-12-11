import { Box, Button, Container, Stack, Typography } from "@mui/material";
import UserItem from "../components/UserItem";

export default function Admin() {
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
          <Typography variant="h4">Admin Panel</Typography>
          <Typography>You can manage users from here</Typography>
        </Box>
        <Button variant="contained">+ Add</Button>
      </Box>
      <Stack spacing={3} sx={{ width: "100%" }}>
        <UserItem />
        <UserItem />
        <UserItem />
      </Stack>
    </Container>
  );
}
