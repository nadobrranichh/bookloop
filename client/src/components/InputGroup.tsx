import { Box, TextField, Typography, type TextFieldProps } from "@mui/material";
import type { FieldError } from "react-hook-form";

type InputGroupProps = Omit<TextFieldProps, "error"> & {
  error?: FieldError;
};

export default function InputGroup({ error, ...props }: InputGroupProps) {
  return (
    <Box>
      <TextField fullWidth label="Email" error={!!error} {...props} />
      {error && (
        <Typography sx={{ color: "error.main" }}>{error.message}</Typography>
      )}
    </Box>
  );
}
