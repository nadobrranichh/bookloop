import { z } from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export const registerSchema = z
  .object({
    email: z.email(),
    name: z.string().min(2),
    password: z.string().min(8),
    repeatPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.repeatPassword, {
    error: "Passwords do not match",
    path: ["repeatPassword"],
  });

export const addBookSchema = z.object({
  title: z.string(),
  author: z.string(),
  genre: z.string(),
  language: z.string(),
  year: z.number().positive(),
});

export type LoginFormFields = z.infer<typeof loginSchema>;

export type RegisterFormFields = z.infer<typeof registerSchema>;

export type AddBookFormFields = z.infer<typeof addBookSchema>;
