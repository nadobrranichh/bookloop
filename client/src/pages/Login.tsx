import { Button, Container, Stack, Typography } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormFields } from "../zod";
import { Link } from "react-router";
import { useForm } from "react-hook-form";
import InputGroup from "../components/InputGroup";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  return (
    <Container sx={{ display: "flex", alignItems: "center", height: "100%" }}>
      <Stack
        component={"form"}
        noValidate
        spacing={2}
        sx={{ maxWidth: 360, mx: "auto" }}
      >
        <Typography variant="h5" sx={{ textAlign: "center" }}>
          Log In
        </Typography>

        <InputGroup error={errors.email} label="Email" {...register("email")} />
        <InputGroup
          error={errors.password}
          label="Password"
          type="password"
          {...register("password")}
        />

        <Button type="submit" variant="contained">
          Log In
        </Button>
        <Typography>
          Don't have an account yet? Register <Link to="/register">here.</Link>
        </Typography>
      </Stack>
    </Container>
  );
}
