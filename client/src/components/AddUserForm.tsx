import { Button, Card, Stack, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import InputGroup from "./InputGroup";
import { registerSchema, type RegisterFormFields } from "../zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { queryClient, requestInit, sendRequest } from "../http";

export default function AddUserForm({ onDone }: { onDone: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormFields>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", repeatPassword: "" },
  });

  const { mutate } = useMutation({
    mutationFn: (data: RegisterFormFields) =>
      sendRequest("/admin/users", requestInit("POST", data)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      onDone();
    },
  });
  return (
    <Card sx={{ p: 3 }}>
      <Stack
        component={"form"}
        onSubmit={handleSubmit((data) => mutate(data))}
        spacing={2}
        sx={{ width: { xs: 250, md: 360 } }}
      >
        <Typography variant="h5" sx={{ textAlign: "center" }}>
          Add User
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
          Add
        </Button>
      </Stack>
    </Card>
  );
}
