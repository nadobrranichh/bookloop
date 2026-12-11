import { Router } from "express";
import { query } from "express-validator";
import { validate } from "../middleware/validate.middleware.js";
import { getBooks } from "../controllers/books.controller.js";
import { authenticateToken } from "../middleware/auth.middleware.js";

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

export default router;
