import { Router } from "express";
import { authenticateToken } from "../middleware/auth.middleware.js";
import { getMe, getMyBooks } from "../controllers/me.controller.js";

const router = Router();

router.get("/", authenticateToken, getMe);

router.get("/books", authenticateToken, getMyBooks);

export default router;
