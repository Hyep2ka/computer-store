import express from "express";
import cors from "cors";
import "dotenv/config";

import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import usersRouter from "./routes/user.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ ok: true }));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/users", usersRouter);

const port = process.env.PORT || 5400;
app.listen(port, () => {
  console.log(`🚀 API running at http://localhost:${port}`);
});