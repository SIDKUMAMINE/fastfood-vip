import express from "express";
import { protect } from "../middlewares/auth.js";
import {
  generateVIPCodes,
  redeemVIPCode,
  getUnusedVIPCodes,
  getAllVIPCodes,
  getUserVIPHistory,
} from "../controllers/vipCodeController.js";

const router = express.Router();

router.post("/generate", protect, generateVIPCodes);
router.post("/redeem", protect, redeemVIPCode);
router.get("/unused", getUnusedVIPCodes);
router.get("/all", getAllVIPCodes);
router.get("/history/mine", protect, getUserVIPHistory);

export default router;