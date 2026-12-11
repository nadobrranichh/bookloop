import { Router } from "express";
import { body, param } from "express-validator";
import { validate } from "../middleware/validate.middleware.js";
import { authenticateToken } from "../middleware/auth.middleware.js";
import {
  addUser,
  deleteUser,
  getUsers,
} from "../controllers/admin.controller.js";
import { requireAdmin } from "../middleware/requireAdmin.middleware.js";

const router = Router();

router.get("/users", authenticateToken, requireAdmin, getUsers);

router.post(
  "/users",
  authenticateToken,
  requireAdmin,
  body("email").isEmail(),
  body("name").isString().trim().isLength({ min: 2 }),
  body("password").isString().isLength({ min: 8 }),
  validate,
  addUser,
);

router.delete(
  "/users/:id",
  authenticateToken,
  requireAdmin,
  param("id").isInt({ min: 1 }),
  validate,
  deleteUser,
);
export default router;
