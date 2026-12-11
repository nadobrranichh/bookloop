import { useForm } from "react-hook-form";
import { registerSchema, type RegisterFormFields } from "../zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router";
import { Button, Container, Stack, Typography } from "@mui/material";
import InputGroup from "../components/InputGroup";

export default function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", repeatPassword: "" },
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
          Register
        </Typography>
        <InputGroup error={errors.name} label="Name" {...register("name")} />
        <InputGroup error={errors.email} label="Email" {...register("email")} />
        <InputGroup
          error={errors.password}
          label="Password"
          type="password"
          {...register("password")}
        />
        <InputGroup
          error={errors.repeatPassword}
          label="Repeat Password"
          type="password"
          {...register("repeatPassword")}
        />

        <Button type="submit" variant="contained">
          Log In
        </Button>
        <Typography>
          Already have an account? Log in <Link to="/login">here.</Link>
        </Typography>
      </Stack>
    </Container>
  );
}
