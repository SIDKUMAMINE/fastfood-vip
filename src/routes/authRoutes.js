import express from "express";
import {
  register,
  login,
  refreshToken,
  getCurrentUser,
} from "../controllers/authController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/refresh", refreshToken);

router.get("/me", protect, getCurrentUser);

export default router;