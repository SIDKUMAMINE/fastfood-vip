import express from "express";
import {
  createFastFood,
  getAllFastFoods,
  getFastFoodById,
  updateFastFood,
  deleteFastFood,
  getFastFoodStats,
} from "../controllers/fastFoodController.js";

const router = express.Router();

router.post("/", createFastFood);
router.get("/", getAllFastFoods);
router.get("/:id", getFastFoodById);
router.put("/:id", updateFastFood);
router.delete("/:id", deleteFastFood);
router.get("/:id/stats", getFastFoodStats);

export default router;          