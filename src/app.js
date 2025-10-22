import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";

// Import des routes
import authRoutes from "./routes/authRoutes.js";
import fastFoodRoutes from "./routes/fastFoodRoutes.js";
import menuItemRoutes from "./routes/menuItemRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import vipCodeRoutes from "./routes/vipCodeRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";

dotenv.config();

const app = express();

// ===== MIDDLEWARES GLOBAUX =====
app.use(cors({
  origin: process.env.CORS_ORIGIN || "http://localhost:3000",
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path}`);
  next();
});

// ===== ROUTES =====
const apiPrefix = process.env.API_PREFIX || "/api/v1";

// 🔐 Routes d'authentification
app.use(`${apiPrefix}/auth`, authRoutes);

// 🏪 Routes FastFood
app.use(`${apiPrefix}/fastfoods`, fastFoodRoutes);

// 🍔 Routes MenuItems
app.use(`${apiPrefix}/menu-items`, menuItemRoutes);

// 🛒 Routes Orders
app.use(`${apiPrefix}/orders`, orderRoutes);

// 🔑 Routes VIPCode
app.use(`${apiPrefix}/vip-codes`, vipCodeRoutes);

// 💳 Routes Transactions & Notifications
app.use(`${apiPrefix}/user`, transactionRoutes);

// ✅ Health check
app.get("/health", (req, res) => {
  res.json({ 
    status: "✅ API OK", 
    timestamp: new Date(),
    version: "1.0.0",
  });
});

// 📚 Documentation des routes
app.get("/", (req, res) => {
  res.json({
    message: "🍔 FastFood VIP API",
    version: "1.0.0",
    endpoints: {
      auth: `${apiPrefix}/auth`,
      fastfoods: `${apiPrefix}/fastfoods`,
      menuItems: `${apiPrefix}/menu-items`,
      orders: `${apiPrefix}/orders`,
      vipCodes: `${apiPrefix}/vip-codes`,
      user: `${apiPrefix}/user`,
    },
    documentation: "See POST /api/v1/auth/register to get started",
  });
});

// ===== ERROR HANDLING =====
app.use(notFound);
app.use(errorHandler);

export default app;