import express from "express";
import {
  createMenuItem,
  getMenuItemsByFastFood,
  getAllMenuItems,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
  toggleMenuItemAvailability,
} from "../controllers/menuItemController.js";

const router = express.Router();

router.post("/", createMenuItem);
router.get("/", getAllMenuItems);
router.get("/fastfood/:fastFoodId", getMenuItemsByFastFood);
router.get("/:id", getMenuItemById);
router.put("/:id", updateMenuItem);
router.delete("/:id", deleteMenuItem);
router.patch("/:id/toggle-availability", toggleMenuItemAvailability);

export default router;