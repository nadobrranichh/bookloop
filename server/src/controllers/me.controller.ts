import type { Request, Response } from "express";
import prisma from "../config/database.js";

export async function getMe(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: { email: true, name: true, role: true },
  });

  if (!user) {
    res.clearCookie("token");
    return res.status(401).json({ message: "Not authenticated" });
  }
  return res.json({ user });
}

export async function getMyBooks(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });
  const books = await prisma.book.findMany({
    where: { ownerId: req.user.id },
    select: { id: true, title: true, author: true, imageUrl: true },
    orderBy: { title: "asc" },
  });
  return res.json({ books });
}
