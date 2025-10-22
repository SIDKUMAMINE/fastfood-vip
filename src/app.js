import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// MIDDLEWARES
app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:3000",
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path}`);
  next();
});

// ROUTES
const apiPrefix = process.env.API_PREFIX || "/api/v1";

app.use(`${apiPrefix}/auth`, authRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "✅ API OK", timestamp: new Date() });
});

// ERROR HANDLING
app.use(notFound);
app.use(errorHandler);

export default app;