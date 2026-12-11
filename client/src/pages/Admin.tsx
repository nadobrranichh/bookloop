import { Box, Button, Container, Stack, Typography } from "@mui/material";
import UserItem from "../components/UserItem";
import Modal from "../components/Modal";
import { useState } from "react";
import AddUserForm from "../components/AddUserForm";

export default function Admin() {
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
          <Typography variant="h4">Admin Panel</Typography>
          <Typography>You can manage users from here</Typography>
        </Box>
        <Button onClick={() => setIsAdding(true)} variant="contained">
          + Add
        </Button>
      </Box>
      <Stack spacing={3} sx={{ width: "100%" }}>
        <UserItem />
        <UserItem />
        <UserItem />
      </Stack>

      <Modal open={isAdding} onClose={() => setIsAdding(false)}>
        <AddUserForm />
      </Modal>
    </Container>
  );
}
