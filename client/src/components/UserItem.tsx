import { Box, Button, Card, Typography } from "@mui/material";

export default function UserItem() {
  return (
    <Card
      sx={{ display: "flex", p: 2, gap: 1, justifyContent: "space-between" }}
    >
      <Box>
        <Typography variant="h6">User Name</Typography>
        <Typography>user@email.com</Typography>
      </Box>
      <Button color="error" variant="contained">
        Delete
      </Button>
    </Card>
  );
}
