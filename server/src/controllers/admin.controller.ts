import type { Request, Response } from "express";
import prisma from "../config/database.js";
import { createUser } from "../service/createUser.js";

export async function getUsers(_req: Request, res: Response) {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true },
  });

  return res.json({ users });
}

export async function addUser(req: Request, res: Response) {
  const { email, name, password } = req.body;

  if (await prisma.user.findUnique({ where: { email } })) {
    return res.status(409).json({ message: "Email already in use" });
  }

  const user = await createUser(email, name, password);
  return res.status(201).json({ user });
}

export async function deleteUser(req: Request, res: Response) {
  const idToDelete = Number(req.params.id);

  if (idToDelete === Number(req.user!.id)) {
    return res.status(400).json({ message: "You cannot delete yourself" });
  }

  const { count } = await prisma.user.deleteMany({ where: { id: idToDelete } });
  if (count === 0) return res.status(404).json({ message: "User not found" });

  return res.json({
    message: "User deleted successfully",
    id: idToDelete,
  });
}
