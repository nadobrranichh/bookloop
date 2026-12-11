import type { Request, Response, NextFunction } from "express";
import prisma from "../config/database.js";

export async function requireAdmin(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  if (!req.user) return res.status(401).json({ message: "Not authenticated" });

  const user = await prisma.user.findUnique({
    where: { id: Number(req.user.id) },
    select: { role: true },
  });
  if (user?.role !== "ADMIN") {
    return res
      .status(403)
      .json({ message: "Not enough rights for this action" });
  }

  next();
}
