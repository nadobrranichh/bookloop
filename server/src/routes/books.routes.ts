import { Router } from "express";
import { body, query } from "express-validator";
import { validate } from "../middleware/validate.middleware.js";
import { addBook, getBooks } from "../controllers/books.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";
import { uploadCover } from "../config/upload.js";

const requiredString = (field: string) =>
  body(field).isString().trim().notEmpty().withMessage(`${field} is required`);

const router = Router();

router.get(
  "/",
  authenticateToken,
  query("page").optional().isInt({ min: 1 }).toInt(),
  query("limit").optional().isInt({ min: 1 }).toInt(),
  query("search").optional().isString(),
  validate,
  getBooks,
);

router.post(
  "/",
  authenticateToken,
  uploadCover.single("cover"),
  requiredString("title"),
  requiredString("author"),
  requiredString("genre"),
  requiredString("language"),
  body("year")
    .isInt({ min: 1, max: new Date().getFullYear() })
    .withMessage("The year is incorrect")
    .toInt(),
  validate,
  addBook,
);

export default router;
