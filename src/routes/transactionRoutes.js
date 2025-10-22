import express from "express";
import { protect } from "../middlewares/auth.js";
import {
  getUserTransactions,
  getAllTransactions,
  getUserNotifications,
  createNotification,
  markNotificationAsSent,
  deleteNotification,
  getDashboardStats,
} from "../controllers/transactionController.js";

const router = express.Router();

// Transactions
router.get("/transactions", protect, getUserTransactions);
router.get("/transactions/all", getAllTransactions);

// Notifications
router.get("/notifications", protect, getUserNotifications);
router.post("/notifications", createNotification);
router.put("/notifications/:id/sent", markNotificationAsSent);
router.delete("/notifications/:id", deleteNotification);

// Dashboard
router.get("/dashboard/stats", protect, getDashboardStats);

export default router;