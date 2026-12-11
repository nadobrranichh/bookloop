import argon2 from "argon2";
import prisma from "../config/database.js";

export async function createUser(
  email: string,
  name: string,
  password: string,
) {
  const passwordHash = await argon2.hash(password);
  return prisma.user.create({
    data: { name, email, passwordHash },
    select: { id: true, email: true, name: true, role: true },
  });
}
