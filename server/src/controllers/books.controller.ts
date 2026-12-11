import type { Request, Response } from "express";
import prisma from "../config/database.js";

export async function getBooks(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const page = Number(req.query.page) || 1;
  const limit = Math.min(30, Math.max(1, Number(req.query.limit) || 10));
  const search = String(req.query.search);

  const where = search
    ? {
        OR: [{ title: { contains: search } }, { author: { contains: search } }],
      }
    : {};

  const [books, total] = await prisma.$transaction([
    prisma.book.findMany({
      where,
      select: { id: true, title: true, author: true, imageUrl: true },
      orderBy: { title: "desc" },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.book.count({ where }),
  ]);

  return res.json({
    books,
    page,
    totalPages: Math.ceil(total / limit),
    total,
  });
}
