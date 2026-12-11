import multer from "multer";
import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";

export const COVERS_DIR = "uploads/covers";
mkdirSync(COVERS_DIR, { recursive: true });

const types: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

export const uploadCover = multer({
  storage: multer.diskStorage({
    destination: COVERS_DIR,
    filename: (_req, file, cb) => cb(null, randomUUID() + types[file.mimetype]),
  }),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, file.mimetype in types),
});
