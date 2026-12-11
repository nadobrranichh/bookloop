import { Button, Container, Stack, Typography } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormFields } from "../zod";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import InputGroup from "../components/InputGroup";
import { useMutation } from "@tanstack/react-query";
import { useUserStore } from "../store/useUserStore";
import { requestInit, sendRequest } from "../http";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormFields>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const [serverError, setServerError] = useState<string | null>(null);

  const { setUser } = useUserStore();

  const { mutate } = useMutation({
    mutationFn: (data: LoginFormFields) =>
      sendRequest("/login", requestInit("POST", data)),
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
          Log In
        </Typography>

        {serverError && (
          <Typography sx={{ color: "error" }}>{serverError}</Typography>
        )}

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
