import { Router } from "express";
import { body, param, query } from "express-validator";
import { validate } from "../middleware/validate.middleware.js";
import {
  addBook,
  deleteBook,
  getBookById,
  getBooks,
  updateBook,
} from "../controllers/books.controller.js";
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

router.get(
  "/:id",
  authenticateToken,
  param("id").isInt({ min: 1 }),
  validate,
  getBookById,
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

router.patch(
  "/:id",
  authenticateToken,
  param("id").isInt({ min: 1 }),
  body("title").optional().isString().trim().notEmpty(),
  body("author").optional().isString().trim().notEmpty(),
  body("genre").optional().isString().trim().notEmpty(),
  body("language").optional().isString().trim().notEmpty(),
  body("year").optional().isInt({ min: 1, max: new Date().getFullYear() }),
  validate,
  updateBook,
);

router.delete(
  "/:id",
  authenticateToken,
  param("id").isInt({ min: 1 }),
  validate,
  deleteBook,
);

export default router;
