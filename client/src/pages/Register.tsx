import { useForm } from "react-hook-form";
import { registerSchema, type RegisterFormFields } from "../zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import { Button, Container, Stack, Typography } from "@mui/material";
import InputGroup from "../components/InputGroup";
import { useMutation } from "@tanstack/react-query";
import { requestInit, sendRequest } from "../http";
import { useUserStore } from "../store/useUserStore";
import { useState } from "react";

export default function Register() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", repeatPassword: "" },
  });
  const { setUser } = useUserStore();

  const [serverError, setServerError] = useState<string | null>(null);

  const { mutate } = useMutation({
    mutationFn: (data: RegisterFormFields) =>
      sendRequest("/register", requestInit("POST", data)),
    onSuccess: (res) => {
      setUser(res.user);
      navigate("/books");
    },
    onError: (err) => setServerError(err.message || "Login failed"),
  });

  return (
    <Container>
      <Stack
        component={"form"}
        onSubmit={handleSubmit((data) => mutate(data))}
        noValidate
        spacing={2}
        sx={{ maxWidth: 360, mx: "auto" }}
      >
        <Typography variant="h5" sx={{ textAlign: "center" }}>
          Register
        </Typography>
        {serverError && (
          <Typography sx={{ color: "error" }}>{serverError}</Typography>
        )}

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
