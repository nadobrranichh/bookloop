import { Box, Button, Card, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { queryClient, requestInit, sendRequest } from "../http";
import type { User } from "../types";

export default function UserItem({ user }: { user: User }) {
  const { mutate } = useMutation({
    mutationFn: () =>
      sendRequest(`/admin/users/${user.id}`, requestInit("DELETE", {})),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });
  return (
    <Card
      sx={{ display: "flex", p: 2, gap: 1, justifyContent: "space-between" }}
    >
      <Box>
        <Typography variant="h6">{user.name}</Typography>
        <Typography>{user.email}</Typography>
      </Box>
      <Button onClick={() => mutate()} color="error" variant="contained">
        Delete
      </Button>
    </Card>
  );
}
