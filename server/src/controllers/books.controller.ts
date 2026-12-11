import type { Request, Response } from "express";
import prisma from "../config/database.js";
import { matchedData } from "express-validator";
import { unlink } from "node:fs/promises";

export async function getBooks(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const page = Number(req.query.page) || 1;
  const limit = Math.min(30, Math.max(1, Number(req.query.limit) || 10));
  const search =
    typeof req.query.search === "string" ? req.query.search.trim() : "";

  const where = search
    ? {
        OR: [{ title: { contains: search } }, { author: { contains: search } }],
      }
    : {};

  const [books, total] = await prisma.$transaction([
    prisma.book.findMany({
      where,
      select: { id: true, title: true, author: true, imageUrl: true },
      orderBy: { title: "asc" },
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

export async function getBookById(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const bookId = Number(req.params.id);

  const book = await prisma.book.findUnique({
    where: { id: bookId },
    include: { user: { select: { email: true, name: true } } },
  });
  if (!book) return res.status(404).json({ message: "Book Not Found" });

  return res.json({ book });
}

export async function addBook(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const { title, author, genre, language, year } = matchedData<{
    title: string;
    author: string;
    genre: string;
    language: string;
    year: number;
  }>(req);

  try {
    const book = await prisma.book.create({
      data: {
        title,
        author,
        genre,
        language,
        year,
        imageUrl: "",
        ownerId: req.user.id,
      },
    });
    return res.status(201).json({ book });
  } catch (error) {
    if (req.file) await unlink(req.file.path);
    throw error;
  }
}

export async function updateBook(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const bookId = Number(req.params.id);
  const { title, author, genre, language, year } = req.body;
  if (!title && !author && !genre && !language && !year)
    return res.status(400).json({ message: "No data provided to update" });

  const book = await prisma.book.findUnique({ where: { id: bookId } });
  if (!book) return res.status(404).json({ message: "Book not found" });
  if (book.ownerId !== req.user.id)
    return res.status(403).json({ message: "Book belongs to another user" });

  const data: Record<string, string> = {};
  if (title) data.title = title;
  if (author) data.author = author;
  if (genre) data.genre = genre;
  if (language) data.language = language;
  if (year) data.year = year;

  const updated = await prisma.book.update({
    where: { id: bookId },
    data,
  });

  res.json({ book: updated });
}

export async function deleteBook(req: Request, res: Response) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const bookId = Number(req.params.id);
  const book = await prisma.book.findUnique({ where: { id: bookId } });
  if (!book) return res.status(404).json({ message: "Book not found" });
  if (book.ownerId !== req.user.id)
    return res.status(403).json({ message: "Book belongs to another user" });

  await prisma.book.delete({ where: { id: bookId } });
  res.json({
    message: "Book deleted successfully",
    bookId,
  });
}
