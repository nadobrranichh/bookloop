import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import booksRouter from "./routes/books.routes.js";
import meRouter from "./routes/me.routes.js";
import adminRouter from "./routes/admin.routes.js";
import { COVERS_DIR } from "./config/upload.js";

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());

app.use(authRouter);
app.use("/books", booksRouter);
app.use("/me", meRouter);
app.use("/admin", adminRouter);

app.use(
  "/covers",
  express.static(COVERS_DIR, {
    setHeaders: (res) =>
      res.setHeader("Cross-Origin-Resource-Policy", "same-site"),
  }),
);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
});
