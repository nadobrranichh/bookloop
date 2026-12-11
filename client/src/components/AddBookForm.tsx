import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Card, Stack, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import InputGroup from "./InputGroup";
import { addBookSchema, type AddBookFormFields } from "../zod";

export default function AddBookForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddBookFormFields>({
    resolver: zodResolver(addBookSchema),
    defaultValues: { title: "", author: "", genre: "", language: "", year: 0 },
  });
  return (
    <Card sx={{ p: 3 }}>
      <Stack
        component={"form"}
        spacing={2}
        sx={{ width: { xs: 250, md: 360 } }}
      >
        <Typography variant="h5" sx={{ textAlign: "center" }}>
          Add New Book
        </Typography>
        <InputGroup error={errors.title} label="Title" {...register("title")} />
        <InputGroup
          error={errors.author}
          label="Author"
          {...register("author")}
        />
        <InputGroup error={errors.genre} label="Genre" {...register("genre")} />
        <InputGroup
          error={errors.language}
          label="Language"
          {...register("language")}
        />
        <InputGroup
          error={errors.year}
          type="number"
          label="Year"
          {...register("year")}
        />
        <Button variant="contained">Add</Button>
      </Stack>
    </Card>
  );
}
